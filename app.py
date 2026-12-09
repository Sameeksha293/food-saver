import os
import re
import secrets
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, g, jsonify, render_template, request, session
from werkzeug.security import check_password_hash, generate_password_hash


STATUSES = (
    "AVAILABLE",
    "MATCHED",
    "PICKUP SCHEDULED",
    "COLLECTED",
    "IN TRANSIT",
    "DELIVERED",
    "COMPLETED",
    "CANCELLED",
)
NEXT_STATUS = {
    "MATCHED": "PICKUP SCHEDULED",
    "PICKUP SCHEDULED": "COLLECTED",
    "COLLECTED": "IN TRANSIT",
    "IN TRANSIT": "DELIVERED",
    "DELIVERED": "COMPLETED",
}
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")


def create_app(database_path=None, secret_key=None):
    app = Flask(__name__)
    app.config.update(
        SECRET_KEY=secret_key or os.environ.get("SECRET_KEY") or secrets.token_hex(32),
        DATABASE=str(database_path or os.environ.get(
            "DATABASE_PATH", Path(__file__).parent / "foodcycle.db"
        )),
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=os.environ.get("FLASK_ENV") == "production",
        MAX_CONTENT_LENGTH=2 * 1024 * 1024,
    )

    def get_db():
        if "db" not in g:
            db_path = Path(app.config["DATABASE"])
            db_path.parent.mkdir(parents=True, exist_ok=True)
            g.db = sqlite3.connect(db_path)
            g.db.row_factory = sqlite3.Row
            g.db.execute("PRAGMA foreign_keys = ON")
        return g.db

    @app.teardown_appcontext
    def close_db(_error=None):
        db = g.pop("db", None)
        if db is not None:
            db.close()

    def initialize_database():
        db = get_db()
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL,
                role TEXT NOT NULL CHECK (role IN ('donor', 'ngo', 'volunteer', 'admin')),
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS donations (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                donor_id INTEGER NOT NULL REFERENCES users(id),
                claimed_by INTEGER REFERENCES users(id),
                food_name TEXT NOT NULL,
                category TEXT NOT NULL,
                quantity REAL NOT NULL CHECK (quantity > 0),
                unit TEXT NOT NULL CHECK (unit IN ('kg', 'portions')),
                prepared_at TEXT NOT NULL,
                pickup_by TEXT NOT NULL,
                location TEXT NOT NULL,
                notes TEXT NOT NULL DEFAULT '',
                status TEXT NOT NULL DEFAULT 'AVAILABLE'
                    CHECK (status IN (
                        'AVAILABLE', 'MATCHED', 'PICKUP SCHEDULED', 'COLLECTED',
                        'IN TRANSIT', 'DELIVERED', 'COMPLETED', 'CANCELLED'
                    )),
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS donation_tracking (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                donation_id INTEGER NOT NULL REFERENCES donations(id),
                actor_id INTEGER NOT NULL REFERENCES users(id),
                status TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE INDEX IF NOT EXISTS idx_donations_status ON donations(status);
            CREATE INDEX IF NOT EXISTS idx_donations_pickup ON donations(pickup_by);
            """
        )
        db.commit()

    with app.app_context():
        initialize_database()

    @app.before_request
    def ensure_csrf_token():
        if "csrf_token" not in session:
            session["csrf_token"] = secrets.token_urlsafe(32)

    def api_error(message, status=400):
        return jsonify({"error": message}), status

    def require_csrf():
        supplied = request.headers.get("X-CSRF-Token", "")
        expected = session.get("csrf_token", "")
        return bool(supplied and expected and secrets.compare_digest(supplied, expected))

    def current_user():
        user_id = session.get("user_id")
        if not user_id:
            return None
        return get_db().execute(
            "SELECT id, name, email, role FROM users WHERE id = ?", (user_id,)
        ).fetchone()

    def donation_json(row):
        return {
            "id": row["id"],
            "food_name": row["food_name"],
            "category": row["category"],
            "quantity": row["quantity"],
            "unit": row["unit"],
            "prepared_at": row["prepared_at"],
            "pickup_by": row["pickup_by"],
            "location": row["location"],
            "notes": row["notes"],
            "status": row["status"],
            "donor_name": row["donor_name"],
            "is_mine": row["donor_id"] == session.get("user_id"),
            "is_claimed_by_me": row["claimed_by"] == session.get("user_id"),
            "created_at": row["created_at"],
        }

    @app.get("/")
    def index():
        return render_template("index.html", csrf_token=session["csrf_token"])

    @app.get("/api/me")
    def me():
        user = current_user()
        return jsonify({
            "user": dict(user) if user else None,
            "csrf_token": session["csrf_token"],
        })

    @app.post("/api/register")
    def register():
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        data = request.get_json(silent=True) or {}
        name = str(data.get("name", "")).strip()
        email = str(data.get("email", "")).strip().lower()
        password = str(data.get("password", ""))
        role = str(data.get("role", "donor")).strip().lower()
        if not name or len(name) > 80:
            return api_error("Please enter a name of 1–80 characters.")
        if not EMAIL_RE.fullmatch(email) or len(email) > 254:
            return api_error("Enter a valid email address.")
        if len(password) < 10 or len(password) > 128:
            return api_error("Password must be between 10 and 128 characters.")
        if role not in {"donor", "ngo", "volunteer"}:
            return api_error("Choose a supported account type.")
        db = get_db()
        try:
            cursor = db.execute(
                "INSERT INTO users (name, email, password_hash, role, created_at) "
                "VALUES (?, ?, ?, ?, ?)",
                (name, email, generate_password_hash(password), role, datetime.now(timezone.utc).isoformat()),
            )
            db.commit()
        except sqlite3.IntegrityError:
            return api_error("An account with that email already exists.", 409)
        session["csrf_token"] = secrets.token_urlsafe(32)
        session["user_id"] = cursor.lastrowid
        return jsonify({"user": dict(current_user()), "csrf_token": session["csrf_token"]}), 201

    @app.post("/api/login")
    def login():
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        data = request.get_json(silent=True) or {}
        email = str(data.get("email", "")).strip().lower()
        password = str(data.get("password", ""))
        user = get_db().execute(
            "SELECT id, name, email, password_hash, role FROM users WHERE email = ?",
            (email,),
        ).fetchone()
        if not user or not check_password_hash(user["password_hash"], password):
            return api_error("Email or password is incorrect.", 401)
        session.clear()
        session["user_id"] = user["id"]
        session["csrf_token"] = secrets.token_urlsafe(32)
        return jsonify({
            "user": {"id": user["id"], "name": user["name"], "email": user["email"], "role": user["role"]},
            "csrf_token": session["csrf_token"],
        })

    @app.post("/api/logout")
    def logout():
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        session.clear()
        session["csrf_token"] = secrets.token_urlsafe(32)
        return jsonify({"ok": True, "csrf_token": session["csrf_token"]})

    @app.get("/api/donations")
    def list_donations():
        db = get_db()
        status = request.args.get("status", "").strip().upper()
        search = request.args.get("q", "").strip()[:100]
        query = """
            SELECT d.*, u.name AS donor_name
            FROM donations d JOIN users u ON u.id = d.donor_id
            WHERE d.status != 'CANCELLED'
        """
        params = []
        if status in STATUSES and status != "CANCELLED":
            query += " AND d.status = ?"
            params.append(status)
        if search:
            query += " AND (d.food_name LIKE ? OR d.category LIKE ? OR d.location LIKE ?)"
            wildcard = f"%{search}%"
            params.extend((wildcard, wildcard, wildcard))
        query += " ORDER BY CASE d.status WHEN 'AVAILABLE' THEN 0 ELSE 1 END, d.pickup_by ASC, d.id DESC LIMIT 100"
        rows = db.execute(query, params).fetchall()
        return jsonify({"donations": [donation_json(row) for row in rows]})

    @app.post("/api/donations")
    def create_donation():
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        user = current_user()
        if not user:
            return api_error("Sign in to share a surplus listing.", 401)
        if user["role"] != "donor" and user["role"] != "admin":
            return api_error("Only donor accounts can create listings.", 403)
        data = request.get_json(silent=True) or {}
        food_name = str(data.get("food_name", "")).strip()
        category = str(data.get("category", "")).strip()
        location = str(data.get("location", "")).strip()
        notes = str(data.get("notes", "")).strip()
        unit = str(data.get("unit", "kg")).strip()
        try:
            quantity = float(data.get("quantity", 0))
        except (TypeError, ValueError):
            return api_error("Enter a valid quantity.")
        prepared_at = str(data.get("prepared_at", "")).strip()
        pickup_by = str(data.get("pickup_by", "")).strip()
        if not food_name or len(food_name) > 100:
            return api_error("Food name is required (100 characters max).")
        if category not in {"Prepared meal", "Produce", "Bakery", "Dairy", "Packaged", "Other"}:
            return api_error("Choose a valid food category.")
        if not location or len(location) > 160:
            return api_error("Pickup location is required (160 characters max).")
        if len(notes) > 500:
            return api_error("Notes must be 500 characters or fewer.")
        if not 0 < quantity <= 10000:
            return api_error("Quantity must be greater than 0 and no more than 10,000.")
        if unit not in {"kg", "portions"}:
            return api_error("Choose kg or portions.")
        try:
            prepared = datetime.fromisoformat(prepared_at.replace("Z", "+00:00"))
            pickup = datetime.fromisoformat(pickup_by.replace("Z", "+00:00"))
        except ValueError:
            return api_error("Enter valid preparation and pickup dates.")
        now = datetime.now(timezone.utc)
        if prepared.tzinfo is None:
            prepared = prepared.replace(tzinfo=timezone.utc)
        if pickup.tzinfo is None:
            pickup = pickup.replace(tzinfo=timezone.utc)
        if prepared > now or pickup <= now or pickup <= prepared:
            return api_error("Preparation must be in the past and pickup must be in the future.")

        db = get_db()
        cursor = db.execute(
            """INSERT INTO donations
            (donor_id, food_name, category, quantity, unit, prepared_at, pickup_by,
             location, notes, status, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'AVAILABLE', ?)""",
            (user["id"], food_name, category, quantity, unit, prepared_at, pickup_by,
             location, notes, now.isoformat()),
        )
        donation_id = cursor.lastrowid
        db.execute(
            "INSERT INTO donation_tracking (donation_id, actor_id, status, created_at) VALUES (?, ?, ?, ?)",
            (donation_id, user["id"], "AVAILABLE", now.isoformat()),
        )
        db.commit()
        row = db.execute(
            "SELECT d.*, u.name AS donor_name FROM donations d JOIN users u ON u.id=d.donor_id WHERE d.id=?",
            (donation_id,),
        ).fetchone()
        return jsonify({"donation": donation_json(row)}), 201

    @app.post("/api/donations/<int:donation_id>/claim")
    def claim_donation(donation_id):
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        user = current_user()
        if not user:
            return api_error("Sign in with an NGO account to claim food.", 401)
        if user["role"] != "ngo" and user["role"] != "admin":
            return api_error("Only NGO accounts can claim donations.", 403)
        db = get_db()
        now = datetime.now(timezone.utc).isoformat()
        cursor = db.execute(
            "UPDATE donations SET status='MATCHED', claimed_by=? WHERE id=? AND status='AVAILABLE'",
            (user["id"], donation_id),
        )
        if cursor.rowcount != 1:
            db.rollback()
            return api_error("This listing is no longer available.", 409)
        db.execute(
            "INSERT INTO donation_tracking (donation_id, actor_id, status, created_at) VALUES (?, ?, ?, ?)",
            (donation_id, user["id"], "MATCHED", now),
        )
        db.commit()
        return jsonify({"ok": True, "status": "MATCHED"})

    @app.post("/api/donations/<int:donation_id>/advance")
    def advance_donation(donation_id):
        if not require_csrf():
            return api_error("Session expired. Refresh and try again.", 403)
        user = current_user()
        if not user:
            return api_error("Sign in to update this delivery.", 401)
        db = get_db()
        donation = db.execute(
            "SELECT status, claimed_by FROM donations WHERE id=?", (donation_id,)
        ).fetchone()
        if not donation:
            return api_error("Donation not found.", 404)
        if user["role"] != "admin" and donation["claimed_by"] != user["id"]:
            return api_error("Only the claiming NGO can update this delivery.", 403)
        next_status = NEXT_STATUS.get(donation["status"])
        if not next_status:
            return api_error("There are no further delivery steps.", 409)
        now = datetime.now(timezone.utc).isoformat()
        db.execute(
            "UPDATE donations SET status=? WHERE id=? AND status=?",
            (next_status, donation_id, donation["status"]),
        )
        db.execute(
            "INSERT INTO donation_tracking (donation_id, actor_id, status, created_at) VALUES (?, ?, ?, ?)",
            (donation_id, user["id"], next_status, now),
        )
        db.commit()
        return jsonify({"ok": True, "status": next_status})

    @app.get("/api/stats")
    def stats():
        db = get_db()
        counts = db.execute(
            """SELECT
                COUNT(*) AS listings,
                COALESCE(SUM(CASE WHEN status='AVAILABLE' AND unit='kg' THEN quantity ELSE 0 END), 0) AS available_kg,
                COALESCE(SUM(CASE WHEN status IN ('DELIVERED','COMPLETED') AND unit='kg' THEN quantity ELSE 0 END), 0) AS rescued_kg,
                COUNT(DISTINCT CASE WHEN status IN ('DELIVERED','COMPLETED') THEN claimed_by END) AS partner_ngos
            FROM donations WHERE status != 'CANCELLED'"""
        ).fetchone()
        values = {key: counts[key] for key in counts.keys()}
        values["meals_estimate"] = round(values["rescued_kg"] / 0.4)
        values["co2_kg_estimate"] = round(values["rescued_kg"] * 2.5, 1)
        return jsonify(values)

    @app.get("/health")
    def health():
        get_db().execute("SELECT 1")
        return jsonify({"status": "ok"})

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")))

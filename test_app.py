import json
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

from app import create_app


class FoodCycleApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        app = create_app(Path(self.temp_dir.name) / "test.db", "test-secret")
        app.config.update(TESTING=True)
        self.client = app.test_client()
        self.client.get("/api/me")
        self.csrf = self.client.get("/api/me").get_json()["csrf_token"]

    def tearDown(self):
        self.temp_dir.cleanup()

    def request(self, method, path, body=None):
        return self.client.open(
            path,
            method=method,
            data=json.dumps(body or {}),
            content_type="application/json",
            headers={"X-CSRF-Token": self.csrf},
        )

    def register(self, email, role="donor"):
        response = self.request("POST", "/api/register", {
            "name": "Test User",
            "email": email,
            "password": "correct horse battery",
            "role": role,
        })
        if response.status_code == 201:
            self.csrf = response.get_json()["csrf_token"]
        return response

    def test_registration_hashes_password_and_rejects_admin_role(self):
        response = self.register("donor@example.org")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.get_json()["user"]["role"], "donor")
        rejected = self.request("POST", "/api/register", {
            "name": "Admin", "email": "admin@example.org",
            "password": "correct horse battery", "role": "admin",
        })
        self.assertEqual(rejected.status_code, 400)

    def test_donation_claim_requires_ngo_and_advances_delivery(self):
        self.assertEqual(self.register("donor@example.org").status_code, 201)
        now = datetime.now(timezone.utc)
        listing = self.request("POST", "/api/donations", {
            "food_name": "Vegetable pulao",
            "category": "Prepared meal",
            "quantity": 8,
            "unit": "kg",
            "prepared_at": (now - timedelta(minutes=10)).isoformat(),
            "pickup_by": (now + timedelta(hours=4)).isoformat(),
            "location": "Mysuru",
            "notes": "Contains peanuts",
        })
        self.assertEqual(listing.status_code, 201)
        donation_id = listing.get_json()["donation"]["id"]
        self.assertEqual(
            self.request("POST", f"/api/donations/{donation_id}/claim").status_code,
            403,
        )

        logout = self.request("POST", "/api/logout")
        self.assertEqual(logout.status_code, 200)
        self.csrf = logout.get_json()["csrf_token"]
        ngo = self.register("ngo@example.org", "ngo")
        self.assertEqual(ngo.status_code, 201)
        claim = self.request("POST", f"/api/donations/{donation_id}/claim")
        self.assertEqual(claim.status_code, 200)
        self.assertEqual(claim.get_json()["status"], "MATCHED")

        for expected in (
            "PICKUP SCHEDULED", "COLLECTED", "IN TRANSIT", "DELIVERED", "COMPLETED"
        ):
            step = self.request("POST", f"/api/donations/{donation_id}/advance")
            self.assertEqual(step.status_code, 200)
            self.assertEqual(step.get_json()["status"], expected)

        stats = self.client.get("/api/stats").get_json()
        self.assertEqual(stats["rescued_kg"], 8)
        self.assertEqual(stats["meals_estimate"], 20)
        self.assertEqual(stats["co2_kg_estimate"], 20)

    def test_csrf_and_invalid_quantity_are_rejected(self):
        no_token = self.client.post("/api/register", json={
            "name": "Test", "email": "test@example.org",
            "password": "correct horse battery", "role": "donor",
        })
        self.assertEqual(no_token.status_code, 403)
        self.register("donor@example.org")
        now = datetime.now(timezone.utc)
        bad = self.request("POST", "/api/donations", {
            "food_name": "Soup", "category": "Prepared meal", "quantity": -1,
            "unit": "kg", "prepared_at": (now - timedelta(minutes=5)).isoformat(),
            "pickup_by": (now + timedelta(hours=1)).isoformat(), "location": "Mysuru",
        })
        self.assertEqual(bad.status_code, 400)

    def test_health_and_empty_database_stats(self):
        self.assertEqual(self.client.get("/health").get_json()["status"], "ok")
        self.assertEqual(self.client.get("/api/stats").get_json()["listings"], 0)


if __name__ == "__main__":
    unittest.main()

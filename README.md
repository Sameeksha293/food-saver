# FoodCycle 2030

**Save Food, Save Lives, Build a Sustainable Future.**

FoodCycle is an Engineering Student Research Committee (SCR) project concept for connecting surplus-food donors with community organisations. This repository contains a functional Flask and SQLite MVP: responsive landing page, accounts, donation listings, keyword search, status filters, NGO claiming, delivery progression, and transparent impact estimates.

## What works in this version

- Register and sign in as a donor, NGO, or volunteer. Passwords are hashed; admin accounts cannot be self-registered.
- Donors can publish food listings with category, quantity, preparation time, pickup deadline, pickup location, and notes for ingredients/allergens.
- NGOs can claim an available listing. The claiming organisation can update its handoff through pickup scheduled, collected, in transit, delivered, and completed.
- Donation state and a basic status history persist in SQLite. Public listings do not expose account emails.
- Search and status filters, responsive layout, persistent English/Kannada/Hindi UI-language preference, localized forms and donation statuses, reduced-motion support, and CSRF checks for state-changing API requests.
- The `/api/stats` figures are calculated from stored listings. Meals are estimated at 0.4 kg per meal and avoided emissions at 2.5 kg CO₂e per kg rescued. These are illustrative research assumptions, not measured outcomes.

The interface currently supports English, Kannada, and Hindi, including form labels, category choices, status labels, empty states, and common action messages. Donor-entered food names, location, notes, and profile names remain as entered and are not machine-translated. Other languages, voice interaction, and RTL translation are not included yet.

## Not configured / not provided

This MVP does **not** implement AI image recognition, OCR, freshness prediction, ML surplus forecasting, OTP, Google OAuth, verified roles, NGO/volunteer administration, automatic matching, maps/routing, QR verification, email/SMS/WhatsApp/push notifications, rewards, complaints, research model evaluation, or FSSAI inspection workflows. It does not certify food as safe. Listings rely on the donor's description; donors must disclose known allergens and storage information and recipients must use their own food-safety checks. Do not use this MVP as the sole basis for distributing food.

External font files are loaded from Google Fonts; the rest of the interface is served locally. No external AI or messaging API is called.

## Run locally

Python 3.10+ recommended.

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:SECRET_KEY = "replace-this-with-a-long-random-secret"
python app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000). The database is created as `foodcycle.db` on first launch. Set `DATABASE_PATH` to choose another path. Copy `.env.example` as a reference; the application does not automatically load `.env` files.

## Test

```powershell
python -m unittest discover -s tests -v
```

Tests use a temporary SQLite database and do not modify the local application database.

## Deploy to Render

The included `render.yaml` configures a Python web service, generated secret, health check, and a mounted SQLite data disk. SQLite needs persistent storage on a hosted service; the configured Render disk requires a plan that supports persistent disks. Confirm current Render pricing and disk availability before provisioning.

1. Push this project to a GitHub repository you control.
2. In Render, choose **New → Blueprint**, connect that repository, and deploy using `render.yaml`.
3. Wait for `/health` to pass. Render will show the public `https://…onrender.com` address.
4. Keep `SECRET_KEY` private and back up the mounted database. Use HTTPS and configure a custom domain if desired.

No hosted link exists until the repository is connected and a Render service is deployed. Do not commit `.env` files or real user data to source control.

## API outline

- `GET /api/me`, `POST /api/register`, `POST /api/login`, `POST /api/logout`
- `GET /api/donations?q=&status=`, `POST /api/donations`
- `POST /api/donations/<id>/claim`, `POST /api/donations/<id>/advance`
- `GET /api/stats`, `GET /health`

Mutating endpoints require the session's `X-CSRF-Token`, available from `GET /api/me`. The public account form is a demonstrator, not a production identity-verification flow. Before a public launch, add rate limiting, email verification, account recovery, organisation/volunteer review, audit and retention policies, secure upload handling, and a food-safety operating procedure.

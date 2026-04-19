# Vendor Onboarding Portal

A full-stack vendor registration and management portal built with **FastAPI** (Python) and **React + Vite** (TypeScript).

## ✨ Features

- **Register vendors** with name, category, contact email, phone number, company website & address
- **Approve vendors** via one-click action
- **Filter vendors** by category (Staffing Agency, Freelance Platform, Consultant)
- **Light / Dark mode** toggle with local storage persistence
- **Live stats** — total, pending, and approved vendor counts in the header
- Clickable website links in the vendor table

## 🗂️ Project Structure

```
interview/
├── backend/          # FastAPI REST API (Python)
│   ├── main.py
│   └── requirements.txt
└── frontend/         # React + Vite + TypeScript UI
    ├── src/
    │   ├── App.tsx
    │   ├── api.ts
    │   ├── index.css
    │   └── components/
    │       ├── VendorForm.tsx
    │       └── VendorTable.tsx
    ├── index.html
    └── package.json
```

## 🚀 Getting Started

### Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at **http://localhost:8000**  
Swagger docs at **http://localhost:8000/docs**

### Frontend

```bash
cd frontend
npm install
npm run dev
```

App runs at **http://localhost:5173**

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/vendors` | List all vendors (optional `?category=` filter) |
| `POST` | `/vendors` | Register a new vendor |
| `PATCH` | `/vendors/{id}/approve` | Approve a vendor |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | Python, FastAPI, Pydantic, Uvicorn |
| Frontend | React 19, TypeScript, Vite |
| Styling | Vanilla CSS (dark/light theme) |

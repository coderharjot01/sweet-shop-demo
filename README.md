
# Sweet Shop Management System

A full-stack Sweet Shop Management System built with Python (FastAPI) and React (Vite).
This project follows a strict Test-Driven Development (TDD) methodology and features a premium, responsive UI.

## Tech Stack

### Backend
*   **Language:** Python 3.x
*   **Framework:** FastAPI
*   **Database:** SQLite (SQLAlchemy ORM)
*   **Authentication:** JWT (OAuth2)
*   **Testing:** pytest

### Frontend
*   **Framework:** React (Vite)
*   **Styling:** Tailwind CSS
*   **Animation:** Framer Motion
*   **HTTP Client:** Axios (with Interceptors)

## Setup & Execution

### 1. Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Run Tests (TDD Verification)
pytest

# Start Server
uvicorn app.main:app --reload
```
The API will be available at `http://127.0.0.1:8000`.
Documentation is at `http://127.0.0.1:8000/docs`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The application will run at `http://localhost:5173`.

## Features
*   **Authentication:** User Registration & Login with Role-based access (User/Admin).
*   **Sweet Inventory:**
    *   **Public:** View and Search sweets.
    *   **Admin:** Add, Edit, Delete, and Restock sweets.
*   **Sales:** Users can purchase sweets (decrements stock). Live validation prevents purchasing out-of-stock items.
*   **UI/UX:** Glassmorphism design, animated cards, responsive layout.

## My AI Usage
This project was co-authored with **Antigravity**, an agentic AI coding assistant by Google DeepMind.
*   **Scaffolding:** Antigravity generated the initial file structure for both Backend and Frontend.
*   **TDD Generation:** The test suite (`backend/app/tests/`) was generated *before* the implementation code to adhere to TDD principles.
*   **Implementation:** The Core Domain logic (FastAPI routers, Models) and Frontend components (React/Tailwind) were implemented by Antigravity based on the User's specifications.

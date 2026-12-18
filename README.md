# Expense Tracker

A small full-stack app for keeping track of where your money goes. You sign up, make a few categories (food, travel, bills, whatever you spend on), and log expenses against them. You can filter by month, year or category, flip through pages of results, and edit or delete anything you've entered.

I built it as a portfolio project to learn how a real login-protected web app fits together, from the database all the way to the buttons. The backend is FastAPI with MySQL, and the frontend is React. The screens were designed in Figma first, then built to match.

![Login page](docs/screenshots/login_page.png)
![Expenses page](docs/screenshots/expenses.png)
![Categories page](docs/screenshots/categories.png)

## What it does

- Register and log in. Passwords are hashed with bcrypt, and sessions use JWT tokens that expire after 30 minutes.
- Create, edit and delete categories, each with its own color and icon, plus a live preview while you pick them.
- Create, edit and delete expenses with an amount, description, category and date.
- Filter expenses by month, year and category, with paging (10, 20 or 50 rows at a time).
- Proper empty states and loading skeletons, so a brand new account doesn't just look broken.
- Edit your name on the profile page, or delete your account and everything attached to it.
- Everyone only ever sees their own data. Every query is scoped to the logged-in user.

Amounts are shown in Rs.

## Built with

**Backend:** Python, FastAPI, SQLAlchemy, MySQL (through PyMySQL), Pydantic, python-jose for JWTs, passlib with bcrypt

**Frontend:** React, Vite, Tailwind CSS, React Router, Axios

## Running it locally

You'll need Python 3.10 or newer, Node 18 or newer, and a running MySQL server. I developed it on Windows, so the commands below are PowerShell. On Mac or Linux the only real difference is activating the virtual environment.

### 1. Clone it

```powershell
git clone https://github.com/AadityaJoshi31/Expense_Tracker.git
cd Expense_Tracker
```

### 2. Create the database

Open a MySQL client and run:

```sql
CREATE DATABASE expense_tracker;
```

The tables get created automatically the first time the backend starts.

### 3. Set up the backend

```powershell
python -m venv venv
venv\Scripts\activate
pip install -r backend\requirements.txt
```

Inside `backend/`, create a file called `.env` (there's a `.env.example` to copy from):

```
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
DB_PORT=3306
DB_NAME=expense_tracker
SECRET_KEY=paste_a_long_random_string_here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

You can generate a good secret key with:

```powershell
python -c "import secrets; print(secrets.token_hex(32))"
```

Then start the server from inside the `backend` folder:

```powershell
cd backend
uvicorn main:app --reload
```

It runs on `http://127.0.0.1:8000`. FastAPI also gives you interactive docs at `http://127.0.0.1:8000/docs`, which is handy for poking at the API.

### 4. Set up the frontend

In a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000`, register an account, and you're in. The frontend expects the API at `http://127.0.0.1:8000`. If yours runs somewhere else, change it in `frontend/src/api/client.js`.

## Things worth knowing

- **Deleting a category deletes its expenses too.** The delete dialog says so, but it's worth knowing before you click. Deleting your account removes everything you've made.
- **Your email can't be changed from the profile page.** Changing it safely needs a verification step I haven't built.
- **The token lives in `localStorage`.** That's fine for a project like this, but a production app would be better off with httpOnly cookies.
- **There's no database migration tool.** The tables are created on startup, so if you change a model you'll need to alter the table yourself or drop and recreate it.
- **`bcrypt` is pinned to 4.0.1** because newer versions don't get along with passlib.

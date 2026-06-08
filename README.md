# FeastFlow — Food Item Management App

A full-stack food item management application built with React 19, TypeScript, Node.js, Express, and MySQL.

## Tech Stack

**Frontend:** React 19, TypeScript, Tailwind CSS, Axios, React Router  
**Backend:** Node.js, Express.js, postgres

---

## Project Structure

```
foodapp/
├── backend/          # Node.js + Express REST API
│   ├── src/
│   │   ├── index.js
│   │   ├── db.js
│   │   ├── controllers/foodItemController.js
│   │   └── routes/foodItemRoutes.js
│   ├── .env.example
│   └── package.json
└── frontend/         # React 19 + TypeScript SPA
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── hooks/
    │   ├── lib/
    │   └── types/
    └── package.json
```

---

## Setup

### 1. Database (postgres)

```sql
CREATE DATABASE foodapp;
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# Edit .env with your MySQL credentials

npm install
npm run dev    # runs on port 5000
```

### 3. Frontend

```bash
cd frontend
npm install
npm run dev    # runs on port 5173
```

---

## REST API Endpoints

| Method | Endpoint                     | Description            |
| ------ | ---------------------------- | ---------------------- |
| POST   | /api/fooditem                | Create a food item     |
| GET    | /api/fooditem                | Get all food items     |
| GET    | /api/fooditem?Name=[keyword] | Search by name         |
| GET    | /api/fooditem/:id            | Get food item by ID    |
| PUT    | /api/fooditem/:id            | Update food item       |
| DELETE | /api/fooditem/:id            | Delete food item by ID |
| DELETE | /api/fooditem                | Delete all food items  |

### Food Item Schema

```json
{
  "name": "Butter Chicken",
  "description": "Creamy tomato-based curry",
  "price": 299.0,
  "category": "Main Course",
  "calories": 450,
  "image_url": "https://...",
  "available": true
}
```

---

## Frontend Pages

- **/** — Dashboard with stats, recent items, category breakdown
- **/menu** — Customer-facing menu with search & category filters
- **/manage** — Full CRUD interface: add, edit, delete, search items; grid & list views

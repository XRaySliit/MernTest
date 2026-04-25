# 📦 MERN Item Manager — Lab Test

## 📋 Lab Test Instructions

You are provided with a starter MERN Item Manager project containing separate **frontend** and **backend** applications.

---

## ✅ Your Tasks

### Task 1 — Add a New Field (30 marks)
The current Item has three fields: `name`, `description`, and `price`.

**You must add ONE new field** to the Item across the full stack.

Suggested fields (pick ONE or propose your own):
- `category` (String) — e.g., "Electronics", "Clothing"
- `quantity` (Number) — stock quantity
- `inStock` (Boolean) — whether the item is available
- `imageUrl` (String) — a URL to an item image

You must update ALL of the following:
- [ ] `backend/models/Item.js` — Add the field to the Mongoose schema
- [ ] `backend/routes/itemRoutes.js` — Handle the field in POST and PUT routes
- [ ] `frontend/src/components/ItemForm.js` — Add input for the new field
- [ ] `frontend/src/components/ItemCard.js` — Display the new field

---

### Task 2 — Run Locally (20 marks)
- [ ] Copy `.env.example` to `.env` in the backend folder
- [ ] Replace the placeholder with your own **MongoDB Atlas** connection string
- [ ] Run the backend: `cd backend && npm install && npm start`
- [ ] Run the frontend: `cd frontend && npm install && npm start`
- [ ] Test all CRUD operations (Create, Read, Update, Delete) in the browser

---

### Task 3 — Push to GitHub (15 marks)
- [ ] Create a new **public** GitHub repository
- [ ] Push the full project to GitHub
- [ ] Ensure `.env` is NOT committed (it's in `.gitignore`)

---

### Task 4 — Deploy Backend (15 marks)
Using **Render** or **Railway**:
- [ ] Deploy the `backend/` folder as a Web Service
- [ ] Set the `MONGO_URI` environment variable in the hosting platform
- [ ] Verify your backend live URL works (e.g., `https://your-app.onrender.com/api/items`)

---

### Task 5 — Deploy Frontend (15 marks)
Using **Vercel** or **Netlify**:
- [ ] Update the API URL in `frontend/src/api/itemsApi.js` to your deployed backend URL
- [ ] Deploy the `frontend/` folder
- [ ] Verify the live app can Create, Read, Update, and Delete items

---

### Task 6 — Submission (5 marks)
Submit the following:
- [ ] GitHub repository link (public)
- [ ] Live frontend URL
- [ ] Live backend URL

---

## 🗂️ Project Structure

```
mern-item-manager/
├── backend/
│   ├── models/
│   │   └── Item.js          ← Add new field here
│   ├── routes/
│   │   └── itemRoutes.js    ← Handle new field in POST/PUT
│   ├── .env.example         ← Copy to .env and add your MongoDB URI
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── api/
    │   │   └── itemsApi.js  ← Update BASE_URL after backend deployment
    │   ├── components/
    │   │   ├── ItemCard.js  ← Display new field here
    │   │   ├── ItemForm.js  ← Add input for new field here
    │   │   └── ItemList.js
    │   ├── App.css
    │   ├── App.js
    │   └── index.js
    ├── .gitignore
    └── package.json
```

---

## ⚠️ Important Notes

- All `TODO` comments in the code mark exactly where you need to make changes
- Do **not** commit your `.env` file to GitHub
- Make sure your MongoDB Atlas cluster allows connections from anywhere (`0.0.0.0/0`)
- Test your **deployed** app end-to-end before submitting
- Arrive **10 minutes early** — no extra time will be given

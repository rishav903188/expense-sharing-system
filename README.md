# 💸 Full Stack Expense Sharing System

A simple full-stack web app to track shared expenses and automatically calculate pair-wise debts.

## 🚀 Tech Stack
- Frontend: React (Vite)
- Backend: Node.js + Express
- Storage: JSON file using fs

## ✨ Features
- Add group members (no duplicates)
- Add shared expenses (equal split)
- Automatic debt calculation
- Pair-wise settlement logic
- Member filter view
- Transaction history
- Reset trip functionality

## 🧠 How It Works
After each expense:
1. Equal split is calculated.
2. Net balances are computed.
3. Internal cancellation removes circular debts.
4. Final "who owes whom" is displayed.

## 🛠 Run Locally

### Backend
cd backend
npm install
node server.js


### Frontend
cd frontend
npm install
npm run dev


Frontend runs on: http://localhost:5173  
Backend runs on: http://localhost:5000  

---

Built as a Minor Project using REST APIs and file-based persistence.

# 📊 uTask - Data Visualization Dashboard

A full-stack MERN dashboard application designed for visualizing project analytics, tracking daily tasks, and generating detailed reports. Features a responsive UI with seamless Light/Dark theme switching and one-click data export.

🔗 **Live Demo:** *(Add your deployment link here when ready)*

---

## ✨ Key Features

- **📈 Interactive Data Visualizations:** Beautifully rendered wavy line graphs and bar charts using `Recharts`.
- **🌙 Dark / Light Theme Toggle:** Instant theme switching powered by CSS Variables and React state.
- **📱 Fully Responsive Design:** Optimized for desktop, tablet, and mobile devices with a collapsible "Hamburger" sidebar menu.
- **📄 Data Export Capabilities:** Download your dashboard stats and activity logs in **PDF**, **Excel (XLSX)**, or **CSV** format with a single click.
- **⚡ Professional Loading State:** Smooth animated "Skeleton Loader" that mimics the UI layout while data is fetching from the backend.

---

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS (Styling & Theming)
- Recharts (Data Visualization)
- `jspdf` & `xlsx` (Export Utilities)

**Backend:**
- Node.js
- Express.js (REST API)
- MongoDB & Mongoose (Database connectivity)

---

## 📁 Project Structure

This project follows a split-architecture pattern, separating the Frontend and Backend into distinct folders.

```text
my-dashboard-app/
├── backend/                  <-- Server-side code
│   ├── server.js             <-- Main API entry point
│   ├── .env                  <-- Environment variables
│   └── models/               <-- MongoDB schemas
│
└── frontend/                 <-- Client-side React app
    ├── src/
    │   ├── App.jsx           <-- Core UI, State, and Logic
    │   └── index.css         <-- Global styling & Theme variables
    ├── public/
    ├── package.json
    └── vite.config.js        <-- Proxy configuration for API forwarding

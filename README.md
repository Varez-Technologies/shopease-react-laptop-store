# ShopEase — Modern Laptop E-Commerce Store 💻

A multi-page React e-commerce application for browsing and shopping laptops across top brands including Dell, HP, Lenovo, and Apple.

Developed by **Varez Technologies**.

---

## 📖 About the Project

**ShopEase** is a responsive single-page web app built with **React 19**, **React Router v7**, and **Vite**. It offers a clean e-commerce experience featuring brand filtering, sorting (price low-to-high, high-to-low, top rated), real-time search, detailed product views, and company information pages (About Us, Contact Us).

---

## ✨ Key Features

- 🛍️ **Laptop Product Catalog** — Explore laptops from Dell, HP, Lenovo, and Apple.
- 🔍 **Real-Time Search & Sorting** — Filter by brand, sort by price or rating, and search instantly.
- 📱 **Responsive Design** — Tailored layout for mobile, tablet, and desktop viewports.
- 📄 **Multi-Page Routing** — Smooth page transitions powered by React Router v7 with zero reload.
- 🎨 **Modern Minimalist UI** — Clean typography, badges for top-rated items, and sleek card hover effects.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite 8, React Router v7 |
| **Styling** | Custom Modular CSS |
| **Deployment** | GitHub Pages / Vercel |

---

## 📂 Project Structure

```
my-react-app/
├── public/                # Static assets & icons
├── src/
│   ├── component/         # Reusable UI components (Navbar, Footer, ProductCard, Button)
│   ├── pages/             # Page views (Home, Products, ProductDetail, About, Contact, NotFound)
│   ├── App.jsx            # App layout and route declarations
│   ├── App.css            # Layout & global styles
│   └── main.jsx           # Entry point with HashRouter
├── package.json           # Project dependencies & scripts
└── vite.config.js         # Vite build configuration
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18+ recommended)
- **npm** (v9+ recommended)

### Step 1 — Clone Repository

```bash
git clone https://github.com/Varez-Technologies/shopease-react-laptop-store.git
cd shopease-react-laptop-store
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Run Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 📦 Production Build

To compile the production bundle:

```bash
npm run build
```

The output will be generated in the `dist/` directory.

---

## 📄 License & Ownership

Developed by **Varez Technologies**. All rights reserved.

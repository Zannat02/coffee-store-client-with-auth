# ☕ Espresso Emporium

A full-stack coffee shop web application where users can browse, add, update, and manage coffee products, along with user authentication and a fully responsive, coffee-themed UI.

**Live Site:** _[https://coffee-store-client-with-auth.vercel.app/]_

**Server API:** _[https://coffee-store-server-iota-topaz.vercel.app/]_

**GitHub Repository:** _[https://github.com/Zannat02/coffee-store-server]_

---

## 📖 About the Project

Espresso Emporium is a coffee e-commerce style platform built as a full CRUD application. Authenticated users can add, view, update, and delete coffee items, while everyone can browse the product catalog, learn about the brand, and get in touch through a contact form. The entire UI follows a warm coffee-and-white color theme designed to match the brand identity.

---

## 🚀 Tech Stack

### Frontend
- **React 19** (Vite)
- **Tailwind CSS v4** + **DaisyUI** — utility-first styling & UI components
- **React Router v7** — client-side routing, loaders for data fetching
- **TanStack React Query** — server-state data fetching (used on the Users2 page)
- **Firebase Authentication** — Email/Password & Google Sign-In
- **Axios** & **Fetch API** — HTTP requests
- **SweetAlert2** — alert/confirmation modals
- **Lucide React** — icon library
- **Google Fonts (Rancho)** — custom heading font matching the brand

### Backend
- **Node.js** + **Express.js** — REST API server
- **MongoDB** (Atlas) — database, via the native `mongodb` driver
- **CORS**, **dotenv** — middleware & environment config
- Deployed as a serverless function (Vercel-ready, `module.exports = app`)

---

## ✨ Features

- 🏠 **Home Page** — full-width hero banner, feature highlights, popular coffee products, limited-time offer section, "Coffee Journey" showcase, decorative sections, and an Instagram-style gallery
- ☕ **Coffee CRUD** — Add, view details, update, and delete coffee items (protected — redirects to Sign In if not logged in)
- 👥 **User Management Page** — lists all registered users; responsive table on desktop, card layout on mobile/tablet
- 🔐 **Authentication**
  - Email/Password Sign Up & Sign In (Firebase)
  - Google Sign-In (Firebase popup)
  - Profile photo & display name synced to Firebase Auth on signup
  - Navbar dynamically shows Sign In/Sign Up or Logout + profile avatar based on auth state
- 📄 **About Page** — brand story banner + "You & Me" themed section
- 📞 **Contact Page** — styled contact info + coffee shop visual, plus a message form in the footer
- 🧭 **Fully Responsive Navbar** — mobile dropdown menu, active-link underline indicator
- 🦶 **Global Footer** — brand info, social links, contact details, and a "Send Message" form (hidden on Sign In/Sign Up pages)
- 📱 **Fully Responsive** across mobile, tablet, and desktop for every page/section

---

## 📁 Project Structure (Frontend)

```
src/
├── assets/                  # images (more/, icon/, cups/)
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Home.jsx
│   ├── Banner.jsx
│   ├── ProductsHeader.jsx
│   ├── CoffeeCard.jsx
│   ├── OfferSection.jsx
│   ├── CoffeeJourney.jsx
│   ├── DecorSection.jsx
│   ├── InstagramGallery.jsx
│   ├── AddCoffee.jsx
│   ├── UpdateCoffee.jsx
│   ├── CoffeeDetails.jsx
│   ├── SignIn.jsx
│   ├── SignUp.jsx
│   ├── Users.jsx
│   ├── Users2.jsx
│   ├── About/
│   │   ├── About.jsx
│   │   └── AboutBanner.jsx
│   │   └── YouAndMe.jsx
│   └── Contact/
│       └── Contact.jsx
├── context/
│   ├── AuthContext.js
│   └── AuthProvider.jsx
├── firebase/
│   └── firebase_init.js
├── layout/
│   └── MainLayout.jsx
└── main.jsx
```

---

## 🔑 Environment Variables

### Frontend (`.env`)
```
VITE_API_URL=your_backend_api_url
VITE_apiKey=your_firebase_api_key
VITE_authDomain=your_firebase_auth_domain
VITE_projectId=your_firebase_project_id
VITE_storageBucket=your_firebase_storage_bucket
VITE_messagingSenderId=your_firebase_messaging_sender_id
VITE_appId=your_firebase_app_id
```

### Backend (`.env`)
```
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
PORT=3000
```

---

## 🛠️ Getting Started

### Backend
```bash
npm install
npm run dev   # or: node index.js
```

### Frontend
```bash
npm install
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint            | Description                  |
|--------|----------------------|-------------------------------|
| GET    | `/coffees`           | Get all coffees               |
| GET    | `/coffees/:id`       | Get a single coffee            |
| POST   | `/coffees`           | Add a new coffee               |
| PUT    | `/coffees/:id`       | Update a coffee                |
| DELETE | `/coffees/:id`       | Delete a coffee                |
| GET    | `/users`             | Get all users                  |
| POST   | `/users`              | Add a new user                 |
| PATCH  | `/users`              | Update user's last sign-in time|
| DELETE | `/users/:id`         | Delete a user                  |

---

## 🌐 Deployment

Both the client and server are configured for **Vercel** deployment. The Express server exports the app instance (`module.exports = app`) so it can run as a serverless function in production.

---

## 📌 Future Improvements
- Route-level private route protection (currently handled via in-component auth checks)
- Backend integration for the footer/contact message forms
- Pagination for the coffee and users lists
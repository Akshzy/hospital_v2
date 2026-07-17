# Sunethri Ayurveda - Learning Companion Guide

Welcome to the Sunethri Ayurvedic Hospital and Research Center project! This guide will help you understand the architecture of this full-stack Node.js + React application.

---

## 1. Project Architecture

Our project splits the responsibilities into two distinct domains:
1. **Frontend (Client)**: Built with **React** and **Vite**. It runs in the user's browser, manages the UI, styles (using vanilla CSS), and state, and calls our server API.
2. **Backend (Server)**: Built with **Node.js** and **Express**. It runs on the server, handles data requests, processes form submissions, and interacts with files or databases.

```
sunethri-ayurveda/
├── package.json              # Root package script to run both client and server
├── LEARNING.md               # You are here! Learn how the project works
├── server/                   # Backend (Node.js + Express)
│   ├── package.json          # Server dependencies (Express, Cors, Nodemon)
│   ├── server.js             # Main server logic & setup
│   └── routes.js             # API endpoints (treatments, appointments, research)
└── client/                   # Frontend (React + Vite)
    ├── package.json          # React dependencies
    ├── index.html            # Entry HTML page
    ├── src/
    │   ├── main.jsx          # Mounts React into the DOM
    │   ├── App.jsx           # Main App layout & pages
    │   ├── index.css         # Styling system (Glassmorphism, Scroll-driven animations)
    │   └── components/       # UI Components
    │       ├── TreatmentCarousel.jsx # Horizontally scrolling treatment cards
    │       ├── BookingModal.jsx      # Consultation appointment form
    │       └── ResearchSection.jsx   # Clinical research publications list
```

---

## 2. Key Technologies Explained

### A. React & Frontend State
In React, we build reusable blocks of code called **Components** (e.g., `TreatmentCarousel`, `BookingModal`).
- **State (`useState`)**: This is React's memory. When state changes, React automatically updates the UI.
  - *Example in `App.jsx`*: We store whether the booking modal is open (`isBookingOpen`) or which page the user is viewing.
- **Side Effects (`useEffect`)**: This hook allows us to perform actions when a component is loaded. We use it to fetch treatment lists and research papers from our Express server.

### B. Node.js & Express API
Express is a minimalist web framework for Node.js. It lets us listen to incoming HTTP requests from the browser and send responses.
- **REST Endpoints**:
  - `GET /api/treatments`: Returns JSON containing all Ayurvedic treatments.
  - `POST /api/appointments`: Receives user contact/booking details and saves them.
- **Middleware**:
  - `cors`: Cross-Origin Resource Sharing. Essential because our React dev server runs on port `5173` and our Express server runs on port `5000`. By default, browsers block apps on one port from loading resources from another. `cors` explicitly allows this link.

### C. Glassmorphism CSS
Glassmorphism creates a visual effect of frosted glass, which feels modern, light, and natural.
To create it, we combine:
1. `backdrop-filter: blur(12px)`: Blurs whatever is *behind* the element.
2. `background: rgba(255, 255, 255, 0.15)`: A semi-transparent white backdrop.
3. `border: 1px solid rgba(255, 255, 255, 0.25)`: A light border that highlights the "edges" of the glass.
4. `box-shadow`: Soft shadows that give depth.

### D. Scroll-Driven Animations
Instead of using heavy JavaScript libraries, we use modern CSS features to animate cards as you scroll through them.
- **`view-timeline`**: Tracks an element's visibility as it scrolls on screen.
- **`animation-timeline`**: Automatically applies animation keyframes (`0%` scaled down, `50%` centered/normal, `100%` scaled down) mapped directly to the scroll position!
- **IntersectionObserver Fallback**: For browsers that do not support this CSS spec yet (like Firefox), we write a small JavaScript script to detect which card is centered and scale it up dynamically.

---

## 3. Learning Checkpoints to Explore

As we implement the code, look out for the following files:
1. **[server.js](file:///Users/akshay/.gemini/antigravity/scratch/sunethri-ayurveda/server/server.js)**: Observe how we listen to port `5000` and link API routes.
2. **[index.css](file:///Users/akshay/.gemini/antigravity/scratch/sunethri-ayurveda/client/src/index.css)**: Check how we define CSS variables like `--glass-bg` and styling hooks.
3. **[TreatmentCarousel.jsx](file:///Users/akshay/.gemini/antigravity/scratch/sunethri-ayurveda/client/src/components/TreatmentCarousel.jsx)**: Review how the carousel snaps items, uses CSS timelines, and invokes the `IntersectionObserver` fallback.
4. **[BookingModal.jsx](file:///Users/akshay/.gemini/antigravity/scratch/sunethri-ayurveda/client/src/components/BookingModal.jsx)**: Learn how form handling works in React, capturing inputs and sending them to the backend API.

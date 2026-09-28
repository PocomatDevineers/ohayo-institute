# Ohayo Educational Institute — Full MERN Stack Application

A full-stack **MERN (MongoDB, Express.js, React, Node.js)** implementation of the Ohayo Educational Institute website.

---

## 🏗️ Architectural Overview

```text
mern-ohayo-institute/
├── backend/                     # Node.js + Express + MongoDB REST API
│   ├── config/
│   │   └── db.js                # Resilient Mongoose MongoDB connection & fallback handler
│   ├── controllers/             # Business logic controllers
│   │   ├── blogController.js    # Blog query & filtering logic
│   │   ├── contactController.js # Contact form submission & leads management
│   │   ├── courseController.js  # Japanese language course data
│   │   ├── serviceController.js # Educational services logic (slug-based)
│   │   └── testimonialController.js # Student feedback management
│   ├── middleware/
│   │   └── errorHandler.js      # Centralized 404 & 500 error handling
│   ├── models/                  # Mongoose Schemas & Models
│   │   ├── Blog.js              # Blog article schema
│   │   ├── Contact.js           # Student inquiry / contact lead schema
│   │   ├── Course.js            # JLPT course schema
│   │   ├── Service.js           # Educational service schema
│   │   └── Testimonial.js       # Student testimonial schema
│   ├── routes/                  # Express REST API routes
│   │   ├── blogRoutes.js        # /api/blogs
│   │   ├── contactRoutes.js     # /api/contact (POST, GET)
│   │   ├── courseRoutes.js      # /api/courses
│   │   ├── serviceRoutes.js     # /api/services
│   │   └── testimonialRoutes.js # /api/testimonials
│   ├── seed/                    # Initial database seed scripts & data
│   │   ├── seedData.js          # Predefined services, courses, blogs & testimonials
│   │   └── seeder.js            # CLI seed tool (npm run seed)
│   ├── .env                     # Server environment variables
│   ├── .env.example             # Server environment template
│   ├── package.json             # Backend dependencies (express, mongoose, cors, morgan, etc.)
│   └── server.js                # Express app entry point
│
├── frontend/                    # Vite + React Client
│   ├── src/
│   │   ├── api/                 # API client & backend service integration
│   │   │   ├── apiClient.js     # Unified fetch wrapper with error handling
│   │   │   ├── blogsApi.js      # Blog endpoints
│   │   │   ├── contactApi.js    # Contact form POST submission
│   │   │   ├── coursesApi.js    # Courses endpoints
│   │   │   ├── servicesApi.js   # Services endpoints
│   │   │   └── testimonialsApi.js # Testimonials endpoints
│   │   ├── assets/              # Figma icons, images and branding assets
│   │   ├── components/          # Reusable UI components
│   │   │   ├── CallToAction.jsx # Amber conversion band
│   │   │   ├── Courses.jsx      # Dynamic JLPT course cards
│   │   │   ├── Footer.jsx       # Footer with contacts & links
│   │   │   ├── Hero.jsx         # Homepage hero with badges
│   │   │   ├── Journey.jsx      # Institute timeline
│   │   │   ├── Navbar.jsx       # Responsive header with services dropdown
│   │   │   ├── Partners.jsx     # Partner institute marquee
│   │   │   ├── ScrollToTop.jsx  # Route change scroll reset
│   │   │   ├── Services.jsx     # Dynamic services grid
│   │   │   ├── Stats.jsx        # Key statistics
│   │   │   ├── Testimonials.jsx # Dynamic student reviews
│   │   │   └── WhyChooseUs.jsx  # Feature cards
│   │   ├── data/                # Local data models & fallback configurations
│   │   ├── pages/               # Route pages
│   │   │   ├── About.jsx        # About Us page
│   │   │   ├── Blog.jsx         # Dynamic blog listing & featured stories
│   │   │   ├── Contact.jsx      # Functional contact & inquiry form
│   │   │   ├── Gallery.jsx      # Photo gallery masonry wall
│   │   │   ├── Home.jsx         # Homepage assembling components
│   │   │   ├── NotFound.jsx     # 404 page
│   │   │   └── ServiceDetail.jsx # Shared template for all 4 services
│   │   ├── styles/
│   │   │   └── globals.css      # CSS design tokens, typography & resets
│   │   ├── App.jsx              # Client router configuration
│   │   └── main.jsx             # React DOM entry point
│   ├── index.html               # HTML template with Google Fonts
│   ├── package.json             # Frontend dependencies
│   └── vite.config.js           # Vite config with backend proxy (/api -> localhost:5000)
│
├── package.json                 # Monorepo orchestration scripts
├── .gitignore                   # Monorepo git ignore rules
└── README.md                    # Project documentation
```

---

## ⚡ Quick Start

### 1. Install Dependencies
You can install dependencies for both frontend and backend using the root orchestration script:
```bash
npm run install:all
```
*(Or run `npm install` inside both `backend` and `frontend` separately).*

### 2. Configure Environment
A default `.env` is already created inside `backend/`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/ohayo_institute
CLIENT_URL=http://localhost:5173
```
*Note: If you are using **MongoDB Atlas**, simply replace `MONGO_URI` with your connection string (e.g. `mongodb+srv://...`).*

### 3. (Optional) Seed Initial Data into MongoDB
If you have MongoDB running, populate the database with initial services, courses, blog posts, and testimonials:
```bash
npm run seed
```
*(To clear all collections, run `npm run seed:destroy`).*

> **Graceful Fallback Mode:**
> If MongoDB is not yet running or credentials are pending, the backend will log a friendly notice and automatically serve default structured data and accept contact inquiries in-memory. The entire site continues to work without crashing!

### 4. Run the Full Application
Start both the Express backend (`http://localhost:5000`) and the Vite React frontend (`http://localhost:5173`) simultaneously:
```bash
npm run dev
```

Or run them individually:
```bash
# Terminal 1: Backend API
npm run server

# Terminal 2: Frontend App
npm run client
```

Open `http://localhost:5173` in your browser.

---

## 🔌 API Endpoints Reference

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Backend status & database connectivity check |
| `GET` | `/api/services` | Retrieve list of all educational services |
| `GET` | `/api/services/:slug` | Retrieve single service detail by slug (`counseling`, `documentation`, `language-class`, `visa-processing`) |
| `GET` | `/api/courses` | Retrieve all Japanese language courses (`N5` to `N1`) |
| `GET` | `/api/courses/:level` | Retrieve specific course by level (e.g. `/api/courses/n5`) |
| `GET` | `/api/blogs` | Retrieve all blog posts (can filter via query: `?type=featured`, `?type=side`, `?type=card`) |
| `GET` | `/api/blogs/:id` | Retrieve single blog post |
| `GET` | `/api/testimonials` | Retrieve student feedback and ratings |
| `POST` | `/api/contact` | Submit a student inquiry (saves to MongoDB / sends notification) |
| `GET` | `/api/contact` | View all submitted inquiries (Admin) |

### Sample Contact Form Payload (`POST /api/contact`):
```json
{
  "firstName": "Suman",
  "lastName": "Gurung",
  "email": "suman.gurung@example.com",
  "phone": "+977-9800000000",
  "topic": "Language Class",
  "message": "Hello, I am interested in joining the morning batch for the JLPT N5 course."
}
```

---

## 💡 Key Highlights

1. **Zero-Configuration Proxy:** `frontend/vite.config.js` is preconfigured with a proxy for `/api` requests to `http://localhost:5000`.
2. **Real Contact Form Submission:** The contact page (`/contact`) submits directly to the Express + MongoDB backend with active loading, success, and validation error feedback.
3. **Dynamic Frontend Hydration:** Courses, Services, Testimonials, and Blogs seamlessly fetch from the MongoDB API with instant fallback to static defaults.
4. **Production Ready:** Clean code, standardized controllers, Mongoose schemas, and modular architecture.

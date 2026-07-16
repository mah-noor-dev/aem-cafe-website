# AEM Cafe - Premium Cafe Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for a modern cafe, featuring an admin panel, order tracking, reviews, and a warm beige & sage green theme.

## Tech Stack
- **Frontend:** React 19, Vite, Framer Motion
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT

## Features
- Modern, responsive UI with warm beige and sage green theme
- User authentication (Customer / Admin)
- Menu browsing with categories and search
- Cart and checkout system
- Order tracking
- Admin dashboard
- Review system
- Dummy payment integration

## Screenshots
<!-- Add screenshots or a short demo GIF here, e.g.: -->
<!-- ![Home Page](./screenshots/home.png) -->

## Installation

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB instance)

### Backend
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory with:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
```

Then run:
```bash
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```

## Project Structure
```
AEM_CAFE/
├── client/      # React + Vite frontend
├── server/      # Node.js + Express backend
└── README.md
```

## License
This project was built as a personal/academic full-stack project.

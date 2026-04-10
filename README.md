# Welcome to MERN Classic Starter 🚀

This is a complete, production-ready MERN Stack boilerplate with a separated frontend and backend architecture. It's configured to be easy to use and provides a solid foundation for any project!

## 📦 Stack
- **Frontend**: React (Vite), React Router v6, SCSS, Lucide Icons
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: Firebase Client Auth
- **Styling**: SCSS with a pre-configured Light/Dark Mode Theme Provider!

## 🚦 Getting Started

Follow these simple steps to start developing:

### 1. Install Dependencies
Run the following command in the root folder. It will magically install everything for both the client and the server!
```bash
npm install
```

### 2. Environment Variables
You need to set up your environment variables before running the app.

1. **Client**: Copy `client/.env.example` to `client/.env` and add your Firebase API keys.
2. **Server**: Copy `server/.env.example` to `server/.env` and add your MongoDB connection string.

### 3. Start the Development Servers
From the root directory, simply run:
```bash
npm run dev
```
*This command uses `concurrently` to launch both the React frontend (Vite on port 5173) and the Node.js backend (Nodemon on port 5000) simultaneously!*

## 🏗️ Beginner's Architecture Guide (Where to touch)
Don't know where to start? We got you:
- **If you want to change the home page**: Open the file `client/src/pages/Home.jsx`.
- **Login/Auth Page**: Open `client/src/pages/Login.jsx`.
- **Theme and Colors**: Go to `client/src/styles/_variables.scss` to change the primary colors or the dark/light mode colors.
- **Backend API**: Go to `server/routes/api.js` to add new endpoints. The frontend app already makes a call to `/api/hello` to show you that they are communicating.
- **Database**: Go to `server/config/db.js` for the connection. You can create a folder `server/models/` for your Mongoose schemas.

Happy coding! 🎉

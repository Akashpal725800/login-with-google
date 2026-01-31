login-with-google/          <-- Root folder
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── package.json
│   └── .gitignore
├── frontend/frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Home.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .gitignore
├── .gitignore              <-- Root level
└── README.md


# Login with Google

A React application that implements Google OAuth 2.0 login with responsive Bootstrap styling.  
Includes protected Home page and logout functionality.

## Features

- Login using Google account
- Secure token storage in localStorage
- Protected Home page
- Logout functionality
- Responsive UI with Bootstrap

## Screenshots

![Login Page](./screenshots/login.png)
![Home Page](./screenshots/home.png)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Akashpal725800/login-with-google.git



2 Install dependencies for frontend:

cd fronted 
cd fronted
npm install



3 Install dependencies for backend:

cd ../backend
npm install

4 Run frontend:

cd fronted
cd fronted
npm run dev

5 Run backend:

cd backend
npm run dev

6 Open the app in your browser:

http://localhost:5173


Environment Variables

Create a .env file in frontend and backend:

Frontend (fronted/.env):

VITE_GOOGLE_CLIENT_ID=your_google_client_id


Backend (backend/.env):

PORT=5000
MONGO_URI=mongodb://localhost:27017/google
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=supersecretkey

Replace your_google_client_id and your_google_client_secret with actual values.

# EVENT HUB – College Event Management Portal

A full-stack event management system built with the MERN stack.

## Features
- **Role-Based Access**: Student, Organizer, Admin.
- **Workflow**: Organizer creates (pending) -> Admin approves (approved) -> Student registers.
- **Registration**: QR Code generation for tickets.
- **UI**: Premium Red & White theme with Tailwind CSS v4 and Framer Motion.
- **Secure**: JWT authentication and Bcrypt password hashing.

## Setup Instructions

### 1. Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file (one has been created for you with defaults).
3. Ensure MongoDB is running locally.
4. Install dependencies (already done) and start the server:
   ```bash
   npm start
   ```

### 2. Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (already done).
3. Start the development server:
   ```bash
   npm run dev
   ```

## Default Credentials (for testing)
You can sign up as any role. If you want to test the Admin flow, sign up with the role "Admin".

## Tech Stack
- **Frontend**: React, Tailwind CSS v4, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, MongoDB, JWT, Multer, QRCode.

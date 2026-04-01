# ECOLE - Modern School Management System

A comprehensive, responsive, and professional school management platform built with React, Node.js, and MongoDB.

## Features

- **Multi-Role Portals**: Admin, Teacher, Student, and Parent dashboards.
- **Real-time Bus Tracking**: Live location monitoring for school transport via Google Maps and Socket.io.
- **Student & Parent Portals**: View grades, assignments, and child's progress.
- **Admissions System**: Online registration with document upload capability.
- **Admin Dashboard**: Comprehensive management of users, buses, and academic reports.
- **Multi-language Support**: Full support for English, French, and Arabic (RTL).
- **Responsive Design**: Optimized for all devices using Tailwind CSS and Framer Motion.

## Technical Stack

- **Frontend**: React, Tailwind CSS, Lucide Icons, Framer Motion, i18next.
- **Backend**: Node.js, Express, MongoDB, Socket.io, JWT.
- **Maps**: Google Maps API integration.

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (Local or Atlas)
- Google Maps API Key (for live tracking)

### Setup

1. **Clone and Install Backend**:
   ```bash
   cd server
   npm install
   ```

2. **Configure Backend Environment**:
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/school_management
   JWT_SECRET=your_jwt_secret
   GOOGLE_MAPS_API_KEY=your_google_maps_key
   ```

3. **Clone and Install Frontend**:
   ```bash
   cd client
   npm install
   ```

4. **Run the Application**:
   - Backend: `npm run dev` (in `server` folder)
   - Frontend: `npm run dev` (in `client` folder)

## Default Users (for testing)

- **Admin**: admin@ecole.com / admin123
- **Student**: student@ecole.com / student123
- **Parent**: parent@ecole.com / parent123

## Structure

- `/client`: React frontend application.
- `/server`: Express backend API and Socket.io server.
- `/server/src/models`: Mongoose database schemas.
- `/server/src/controllers`: Backend logic and API handlers.
- `/client/src/pages`: Main application views.
- `/client/src/components`: Reusable UI components.

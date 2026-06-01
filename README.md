# Hospital Appointment Management System

A full-stack web application for managing doctor-patient appointments. Doctors can create profiles with their specialties, and patients can browse doctors and book appointments. Doctors can view their appointment schedules.

## Features

- **Doctor Management**
  - Doctor signup with specialty selection
  - Doctor login and profile management
  - View appointment schedule
  - Manage appointment status

- **Patient Management**
  - Patient signup and login
  - Browse available doctors by specialty
  - Book appointments
  - View appointment history
  - Cancel appointments

- **Appointment Management**
  - Real-time appointment scheduling
  - Status tracking (Pending, Confirmed, Completed, Cancelled)
  - Date and time slot management

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

### Frontend
- React with TypeScript
- Tailwind CSS
- Axios for API calls
- React Router for navigation

## Project Structure

```
FSD/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## Installation & Setup

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/hospital-appointment
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

Start the backend server:
```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/doctor-signup` - Doctor registration
- `POST /api/auth/doctor-login` - Doctor login
- `POST /api/auth/patient-signup` - Patient registration
- `POST /api/auth/patient-login` - Patient login

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor profile
- `PUT /api/doctors/:id` - Update doctor profile
- `GET /api/doctors/:id/appointments` - Get doctor's appointments

### Patients
- `GET /api/patients/:id` - Get patient profile
- `PUT /api/patients/:id` - Update patient profile
- `GET /api/patients/:id/appointments` - Get patient's appointments

### Appointments
- `POST /api/appointments` - Book appointment
- `GET /api/appointments/:id` - Get appointment details
- `PUT /api/appointments/:id` - Update appointment status
- `DELETE /api/appointments/:id` - Cancel appointment

## Usage

1. **As a Doctor**:
   - Sign up with your name, email, speciality, and password
   - Login to your dashboard
   - View your appointment schedule
   - Manage appointment status

2. **As a Patient**:
   - Sign up with your name, email, phone, and password
   - Login and browse available doctors
   - Filter doctors by specialty
   - Book appointments with preferred doctor
   - View and manage your appointments

## Future Enhancements

- Email notifications for appointments
- Video consultation support
- Payment integration
- Prescription management
- Medical records storage
- Rating and reviews system
- SMS notifications

## License

MIT

# CampusConnect
Sports events platform for colleges — Final Year Project



# CampusConnect — Full Project Architecture

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React.js + Vite + Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcrypt |
| Payment | Razorpay |
| Email | Nodemailer (Gmail SMTP) |
| File Upload | Multer + Cloudinary |
| State Mgmt | React Context API |

---

## Roles
- **User (Student)** — Browse events, register, pay, view results
- **Organizer (College)** — Create/manage events, view participants, declare results
- **Admin** — Approve organizers, manage users/events, view payment reports

---

## Folder Structure

```
campusconnect/
├── client/                        ← React Frontend
│   ├── public/
│   └── src/
│       ├── assets/                ← logos, images
│       ├── components/
│       │   ├── common/            ← Navbar, Footer, Loader, Modal
│       │   ├── user/              ← EventCard, EventList, RegisterBtn
│       │   ├── organizer/         ← EventForm, ParticipantTable
│       │   └── admin/             ← UserTable, OrganizerApproval
│       ├── pages/
│       │   ├── auth/
│       │   │   ├── Login.jsx
│       │   │   ├── Register.jsx
│       │   │   └── ForgotPassword.jsx
│       │   ├── user/
│       │   │   ├── Home.jsx
│       │   │   ├── EventBrowse.jsx
│       │   │   ├── EventDetail.jsx
│       │   │   ├── MyRegistrations.jsx
│       │   │   └── Results.jsx
│       │   ├── organizer/
│       │   │   ├── OrgDashboard.jsx
│       │   │   ├── CreateEvent.jsx
│       │   │   ├── EditEvent.jsx
│       │   │   ├── Participants.jsx
│       │   │   └── DeclareResult.jsx
│       │   └── admin/
│       │       ├── AdminDashboard.jsx
│       │       ├── ManageUsers.jsx
│       │       ├── ManageOrganizers.jsx
│       │       ├── ManageEvents.jsx
│       │       └── PaymentReports.jsx
│       ├── context/
│       │   ├── AuthContext.jsx    ← global auth state (user, token, role)
│       │   └── EventContext.jsx
│       ├── hooks/
│       │   ├── useAuth.js
│       │   ├── useEvents.js
│       │   └── usePayment.js
│       ├── services/              ← all axios API calls
│       │   ├── authService.js
│       │   ├── eventService.js
│       │   ├── registrationService.js
│       │   └── paymentService.js
│       ├── utils/
│       │   ├── axiosInstance.js   ← base URL + auth interceptors
│       │   ├── roleRoutes.jsx     ← ProtectedRoute by role
│       │   └── helpers.js
│       ├── App.jsx
│       └── main.jsx
│   ├── .env
│   ├── vite.config.js
│   └── package.json
│
└── server/                        ← Express Backend
    ├── config/
    │   ├── db.js                  ← mongoose connection
    │   ├── cloudinary.js
    │   └── razorpay.js
    ├── controllers/
    │   ├── authController.js
    │   ├── eventController.js
    │   ├── registrationController.js
    │   ├── paymentController.js
    │   ├── resultController.js
    │   ├── notificationController.js
    │   └── adminController.js
    ├── middlewares/
    │   ├── authMiddleware.js      ← verifyToken (JWT)
    │   ├── roleMiddleware.js      ← isAdmin, isOrganizer, isUser
    │   ├── uploadMiddleware.js    ← multer + cloudinary storage
    │   └── errorHandler.js
    ├── models/
    │   ├── User.js
    │   ├── Event.js
    │   ├── Registration.js
    │   ├── Payment.js
    │   └── Result.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── eventRoutes.js
    │   ├── registrationRoutes.js
    │   ├── paymentRoutes.js
    │   ├── resultRoutes.js
    │   └── adminRoutes.js
    ├── utils/
    │   ├── sendEmail.js           ← nodemailer helper
    │   ├── generateToken.js
    │   └── emailTemplates.js     ← HTML email templates
    ├── .env
    ├── server.js                  ← entry point
    └── package.json
```

---

## Key .env Variables

### server/.env
```
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret

RAZORPAY_KEY_ID=rzp_test_...
RAZORPAY_KEY_SECRET=...

EMAIL_USER=your@gmail.com
EMAIL_PASS=your_app_password

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

CLIENT_URL=http://localhost:5173
```

### client/.env
```
VITE_API_URL=http://localhost:5000/api
VITE_RAZORPAY_KEY_ID=rzp_test_...
```

---

## API Route Groups
| Prefix | Description |
|---|---|
| `/api/auth` | register, login, logout, refresh token |
| `/api/events` | CRUD events, search/filter, publish |
| `/api/registrations` | register for event, list registrations |
| `/api/payments` | create order, verify payment, refund |
| `/api/results` | declare result, view result by event |
| `/api/admin` | manage users, organizers, events, reports |

---

## Email Notification Triggers
| Trigger | Recipients |
|---|---|
| New event created | All registered users |
| Event registration confirmed | Registering user |
| Payment successful | Registering user |
| Result declared | All registered participants of that event |
| Organizer approved | Organizer |

---

## Payment Flow (Razorpay)
1. User clicks "Register & Pay"
2. Frontend calls `POST /api/payments/create-order` → backend creates Razorpay order
3. Frontend opens Razorpay checkout modal
4. On success → frontend calls `POST /api/payments/verify`
5. Backend verifies signature using `crypto.createHmac`
6. On success → Registration saved + confirmation email sent

---

## Next Steps (recommended order)
1. Set up MongoDB schemas (User, Event, Registration, Payment, Result)
2. Build auth system (register/login/JWT/role guard)
3. Build event CRUD (organizer side)
4. Build event browse + registration (user side)
5. Integrate Razorpay
6. Add Nodemailer notifications
7. Build admin panel
8. Add result declaration
9. Deploy (Render for backend, Vercel for frontend, MongoDB Atlas)


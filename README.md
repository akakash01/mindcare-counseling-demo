# 🧠 Demo — Mental Health Counseling Platform

> **MinCare** is a modern mental health counseling platform created as an educational and development project. It demonstrates how users, counselors, appointments, authentication, and admin management can be handled in a modern web application.

⚠️ **This is a demo project and is not intended for real-world medical or professional counseling use.**

---

## 🚀 Features

### 👤 User Features

* User registration and login
* User profile management
* Browse available counselors
* Search counselors by:

  * Name
  * Counselor ID
  * Speciality
* View counselor profiles
* View counselor ratings and experience
* View consultation fees
* Voice consultation
* Video consultation
* Chat consultation
* Appointment management
* User dashboard

### 🧑‍⚕️ Counselor Features

* Counselor profile
* Speciality and experience
* Consultation fees
* Voice, video and chat consultation
* Availability information
* Counselor verification status
* Client and appointment management

### 👨‍💼 Admin Features

* Admin authentication
* Admin dashboard
* User management
* Counselor management
* Search and filter users
* View detailed user information
* Role-based access control

---

## 🔐 Role-Based Access

The application supports three main roles:

| Role       | Access                       |
| ---------- | ---------------------------- |
| `admin`    | Admin Dashboard & Management |
| `counslor` | Counselor/Profile Features   |
| `user`     | User Dashboard & Counseling  |

> **Note:** The current demo uses `counslor` as the role value. It can be changed to `counselor` throughout the project if required.

---

## 🛠️ Tech Stack

### Frontend

* **Next.js**
* **React.js**
* **JavaScript**
* **Tailwind CSS**
* **Framer Motion**

### Backend & Services

* **Next.js API Routes**
* **Firebase Authentication**
* **Firebase Firestore**
* **Cloudinary**
* **Razorpay**
* **ZegoCloud**

### Development Tools

* VS Code
* Git
* GitHub
* npm

---

## 📁 Project Structure

```text
Demo/
│
├── public/
│   ├── counselors/
│   └── images/
│
├── src/
│   │
│   ├── app/
│   │   ├── admin/
│   │   │   └── admin-panel/
│   │   │
│   │   ├── profile/
│   │   ├── login/
│   │   ├── register/
│   │   │
│   │   └── api/
│   │       └── login/
│   │
│   ├── components/
│   │   ├── PageLoader.jsx
│   │   └── ...
│   │
│   ├── data/
│   │   ├── users.json
│   │   └── counselors.json
│   │
│   └── ...
│
├── package.json
├── next.config.js
├── tailwind.config.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/akakash01/mindcare-counseling-demo.git
```

### 2. Navigate to the Project

```bash
cd demo
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

> Never upload `.env.local` or private API keys to GitHub.

---

## ▶️ Run Locally

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:3000
```

---

## 🔑 Demo Roles

For testing, the application supports:

### Admin

```text
Role: admin
```

### Counselor

```text
Role: counslor
```

### User

```text
Role: user
```

> Demo credentials can be configured according to the project's login API and user data.

---

## 🔎 Counselor Search

Users can search counselors using:

* Counselor name
* Counselor ID
* Speciality

Example:

```text
Search: Anxiety
```

The counselor list is filtered dynamically based on the search query.

---

## 💳 Consultation System

The demo supports multiple consultation types:

| Consultation  | Example Fee |
| ------------- | ----------: |
| 💬 Chat       |        ₹299 |
| 📞 Voice Call |        ₹499 |
| 🎥 Video Call |        ₹799 |

> These are demo prices and can be modified according to the counselor.

---

## 💰 Payment Flow

The project is designed to demonstrate online payment integration using Razorpay.

```text
User
  ↓
Select Counselor
  ↓
Select Consultation Type
  ↓
Create Appointment
  ↓
Payment
  ↓
Payment Verification
  ↓
Appointment Confirmation
```

---

## 🔐 Authentication Flow

```text
Login Page
    ↓
POST /api/login
    ↓
Validate Credentials
    ↓
Return User Data
    ↓
Store User Information
    ↓
Check User Role
    ↓
┌───────────────┬────────────────┬───────────────┐
│     Admin     │    Counselor   │     User      │
│      ↓        │       ↓        │       ↓       │
│ Admin Panel   │    Profile     │    Profile    │
└───────────────┴────────────────┴───────────────┘
```

---

## 🧑‍💻 Development Commands

### Start Development Server

```bash
npm run dev
```

### Create Production Build

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Run ESLint

```bash
npm run lint
```

---

## 📌 Future Improvements

* [ ] Secure Firebase authentication
* [ ] Server-side role authorization
* [ ] Counselor registration
* [ ] Real-time chat
* [ ] Video consultation
* [ ] Appointment calendar
* [ ] Payment verification
* [ ] Wallet system
* [ ] Counselor commission system
* [ ] Subscription plans
* [ ] Mood tracking
* [ ] Journaling
* [ ] Notifications
* [ ] Email notifications
* [ ] Admin analytics
* [ ] Improved mobile UI
* [ ] Production-level security

---

## 🔒 Security Notes

Since this is a demo project:

* Do not use real patient information.
* Do not store real passwords in JSON files.
* Never expose private API keys.
* Never commit `.env.local`.
* Implement server-side authorization before production use.
* Configure proper Firebase Security Rules.
* Verify payments on the server.
* Validate and sanitize user input.

---

## 🎯 Project Purpose

This project was created to demonstrate practical skills in:

* Full-stack web development
* Next.js application development
* React component design
* Authentication
* Role-based access
* API development
* Database integration
* Payment integration
* Admin dashboard development
* Responsive UI development

---

## 📸 Screenshots

Add your project screenshots in a `screenshots` folder:

```text
screenshots/
├── home.png
├── login.png
├── counselor-list.png
├── counselor-profile.png
├── user-dashboard.png
└── admin-dashboard.png
```

Then add them to the README:

```markdown
![Home Page](./screenshots/home.png)

![Counselor List](./screenshots/counselor-list.png)

![Admin Dashboard](./screenshots/admin-dashboard.png)
```

---

## 🤝 Contributing

This is primarily an educational demo project, but suggestions and improvements are welcome.

1. Fork the repository.
2. Create a new branch:

```bash
git checkout -b feature/new-feature
```

3. Make your changes.
4. Commit your changes:

```bash
git commit -m "Add new feature"
```

5. Push the branch:

```bash
git push origin feature/new-feature
```

6. Create a Pull Request.

---

## 📄 License

This project is created for **educational and demonstration purposes**.

It is not intended to provide real medical, psychological, or professional counseling services.

---

## 👨‍💻 Developer

**Akash Prajapat**

BCA Student | Web Developer | Programmer

### Skills

* Next.js
* React.js
* JavaScript
* Tailwind CSS
* Firebase
* Git & GitHub
* API Integration
* Web Development

---

## ⭐ Project

If you find this demo useful for learning or development, consider giving the repository a ⭐ on GitHub.

---

### 🧠 MindCare Mental Health Counseling Platform

**Connect. Talk. Feel Better.**

A modern educational project demonstrating how a mental health counseling platform can be designed and developed using modern web technologies.

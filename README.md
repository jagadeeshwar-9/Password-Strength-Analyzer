# Password Strength Analyzer

## Project Overview

Password Strength Analyzer is a full-stack web application that analyzes password strength based on security rules, stores encrypted passwords in MongoDB Atlas, and provides an admin dashboard with password statistics.

---

## Features

- Live Password Strength Checker
- Password Suggestions
- Password Generator
- Show / Hide Password
- Password History
- Search Password History
- Duplicate Password Detection
- Bcrypt Password Hashing
- MongoDB Atlas Database
- Admin Login
- Admin Dashboard
- Password Statistics Chart
- Export Password History to CSV
- Export Password History to PDF
- Delete Password History

---

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- EJS
- HTML
- CSS
- JavaScript
- Bcrypt
- Chart.js
- PDFKit
- json2csv

---

## Installation

1. Clone the repository.

2. Install dependencies.

```
npm install
```

3. Create a `.env` file.

```
MONGO_URI=your_mongodb_connection_string
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

4. Run the application.

```
node server.js
```

5. Open your browser.

```
http://localhost:3000
```

---

## Folder Structure

```
PasswordStrengthAnalyzer
│
├── config
├── models
├── public
├── routes
├── views
├── .env
├── package.json
├── server.js
└── README.md
```

---

## Future Enhancements

- User Registration
- User Login
- Email Notifications
- OTP Verification
- Password Expiry Reminder
- Dark Mode
- Responsive Mobile Design

---

## Developer

Developed by Jagadeeshwar

Year: 2026
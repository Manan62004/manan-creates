# Manan Creates — Full-Stack Client Portal & Agency Platform

A full-stack web application built to manage freelance project inquiries, client onboarding, milestone-based payments, and live project tracking.

**Live Demo:** [https://manancreates.infinityfree.io](https://manancreates.infinityfree.io)

## Key Features
- **Authentication & Verification:** Secure user signup and login with Gmail SMTP OTP verification.
- **Client Dashboard:** Clients can submit project inquiries, track live development progress (%), view approved pricing, and submit feedback.
- **Role-Based Admin Panel:** Admin interface to review incoming leads, approve requests with custom pricing (30% advance / 70% final split), and push progress updates with automated email notifications.
- **Payment Integration:** Razorpay checkout (Test Mode) integrated for advance and final milestone payments.
- **Dynamic Client Reviews:** Live rating and review submission system backed by MySQL.

## Tech Stack
- **Frontend:** React.js (Vite), JavaScript (ES6+), CSS3
- **Backend:** PHP (PDO with prepared statements), PHPMailer (SMTP)
- **Database:** MySQL
- **Payments & Deployment:** Razorpay API, InfinityFree (HTTPS & `.htaccess` SPA routing)

## Project Structure
```text
├── frontend/    # React + Vite client application
└── backend/     # PHP REST APIs and PHPMailer integration
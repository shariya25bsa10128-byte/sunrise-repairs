# ☀️ Sunrise Repairs

**A modern, responsive home appliance repair booking platform built with React and Vite.**

Book reliable home appliance repair services through a simple, convenient digital experience.

🌐 **Live Demo:** https://sunriserepairs.netlify.app/

📦 **GitHub Repository:** https://github.com/shariya25bsa10128-byte/sunrise-repairs

---

## 📌 Overview

Sunrise Repairs is a frontend booking application developed for a fictional home appliance repair business based in Pune, India.

The platform digitizes the traditional phone-call and paper-diary booking process, allowing customers to schedule home repair visits through an intuitive interface.

Customers can select an appliance, choose an appointment date and time, enter their contact information, and receive a booking confirmation.

### Supported Services

- ❄️ Air Conditioner Repair
- 🧊 Refrigerator Repair
- 🧺 Washing Machine Repair
- 🚿 Geyser Repair

---

## ✨ Key Features

### 1. Customer Booking System
- Appliance service selection.
- Transparent service pricing and visit charges.
- Appointment date selection.
- Available and unavailable time slots.
- Customer contact information.
- Booking summary and confirmation.
- Unique booking reference generation.

### 2. Availability & Error Handling
- Dynamic loading of booking information from JSON.
- Simulated one-second loading delay.
- Approximately 25% simulated loading failure.
- Retry functionality.
- Empty-state handling.
- Availability checks before booking confirmation.

### 3. Booking Management
- Booking history.
- Appointment cancellation and rescheduling.
- Booking tracking timeline.
- Customer profile management.
- Notification center.

### 4. Additional Features
- Customer reviews and ratings.
- Booking invoices and service completion reports.
- Demonstration technician assignment.
- Admin dashboard.
- Booking statistics and CSV export.

### 5. User Experience
- Responsive desktop and mobile layouts.
- Midnight Orange visual theme.
- Custom homepage imagery.
- Accessible form controls and navigation.
- Loading, success and error feedback.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development and build tooling |
| JavaScript | Application logic |
| CSS3 | Styling and responsive layouts |
| React Router | Client-side navigation |
| Lucide React | Icons |
| Local Storage | Browser-side data persistence |

---

## 📂 Project Structure

```text
sunrise-repairs/
├── public/
│   ├── data/
│   │   └── booking-data.json
│   └── images/
├── src/
│   ├── components/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/shariya25bsa10128-byte/sunrise-repairs.git
```

**2. Navigate to the project directory**

```bash
cd sunrise-repairs
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 📊 Booking Data & Simulation

The application retrieves service and appointment information from:

`public/data/booking-data.json`

The JSON file contains:

- Shop information.
- Service names and prices.
- Visit charges.
- Appointment dates and times.
- Slot availability.

The data-loading service simulates network behaviour through a one-second delay and an approximately 25% failure probability.

This allows the application to demonstrate loading, failure, retry and empty-state handling.

---

## ⚠️ Limitations

Sunrise Repairs is a frontend assessment demonstration rather than a production-ready booking platform.

- No backend database or server-side API is connected.
- Booking records and customer information are stored using browser Local Storage.
- Bookings are not synchronized across users or devices.
- Slot availability does not provide server-side protection against simultaneous bookings.
- Authentication and authorization are not implemented.
- The admin dashboard is a demonstration interface.
- Technician assignments and service completion details use sample data.
- Invoices display estimated charges and are not official tax invoices or payment receipts.
- No real payment processing or technician dispatching is connected.

---

## 🤖 AI Usage Disclosure

AI assistance was used during development and is disclosed in accordance with the assessment requirements.

**Tool:** ChatGPT (OpenAI)

AI assistance included:

- React component development and code assistance.
- Debugging and resolving implementation issues.
- CSS styling and responsive UI improvements.
- Application structure reviews.
- Visual asset generation.
- Documentation preparation.

All generated code and assets were reviewed and integrated into the project by the developer.

---

## 🎥 Project Demonstration

**Live Website:** https://sunriserepairs.netlify.app/

**Screen Recording:** [Add demonstration video link]

The demonstration will cover the booking workflow, appointment availability, error handling and important application features.

---

## ⏱️ Development Time

**Actual development time:** [Enter actual hours]

---

## 👩‍💻 Author

**Sunrise Repairs — Frontend Development Assessment Project**

Developed as a fictional home appliance repair booking application for learning and assessment purposes.

*Sunrise Repairs is not a real business.*

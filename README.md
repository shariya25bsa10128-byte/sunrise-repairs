# Sunrise Repairs

**A responsive home appliance repair booking application built with React and Vite.**

🌐 **Live Website:** https://sunriserepairs.netlify.app/

📦 **GitHub Repository:** https://github.com/shariya25bsa10128-byte/sunrise-repairs

---

## Overview

Sunrise Repairs is a frontend booking experience for a fictional home appliance repair shop based in Pune, India.

The application helps customers book home repair visits for four appliance categories:

- Air conditioner (AC)
- Refrigerator
- Washing machine
- Geyser

It replaces the fictional shop's phone-call and paper-diary booking process with a simple digital booking interface.

Customers can select a service, choose an available appointment date and time, enter their contact details, and receive a booking confirmation.

## Features

### Customer Booking
- Select from four appliance repair services.
- View service prices and visit charges.
- Choose an appointment date.
- View available and unavailable time slots.
- Enter customer name and phone number.
- Review booking details before confirmation.
- Receive a booking reference after successful confirmation.

### Availability and Error States
- Loads service and slot information from a local JSON file.
- Simulates a one-second loading delay.
- Simulates occasional data-loading failures.
- Provides a retry option when loading fails.
- Displays a clear empty state when a day has no available slots.
- Handles appointment availability checks during booking.

### Additional Application Features
- Booking history and appointment management.
- Booking cancellation and rescheduling.
- Customer profile management.
- Booking tracking timeline.
- Notification center.
- Customer reviews and ratings.
- Booking invoice and service completion report.
- Demonstration technician assignment.
- Admin dashboard with booking statistics and CSV export.

### User Interface
- Responsive layout for mobile and desktop.
- Dark Midnight Orange theme.
- Custom homepage and booking-page imagery.
- Keyboard-accessible form controls and navigation.
- Clear loading, success, and error feedback.

## Technology Stack

- React
- Vite
- JavaScript
- CSS3
- React Router
- Lucide React
- Browser Local Storage

## Project Structure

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

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/shariya25bsa10128-byte/sunrise-repairs.git
```

Navigate to the project directory:

```bash
cd sunrise-repairs
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Booking Data

The application loads its service and appointment information from:

`public/data/booking-data.json`

The booking data includes:

- Shop information
- Service names and prices
- Visit fee
- Appointment dates
- Appointment times
- Slot availability

The data-loading service introduces a one-second delay and an approximately 25% simulated failure chance to demonstrate loading and error-handling states.

## Limitations and Omissions

This project is a frontend assessment demonstration, not a production booking platform.

- No backend database or server-side API is connected.
- Booking records and customer information are stored locally in the browser using Local Storage.
- Bookings are not synchronized between different users or devices.
- Slot availability is demonstrated on the frontend and does not provide atomic, server-side protection against simultaneous bookings.
- Authentication and authorization are not implemented.
- The admin dashboard is a demonstration interface and is not protected by administrator authentication.
- Technician assignments and service completion details are sample demonstration data.
- Invoices display estimated charges and are not official tax invoices or payment receipts.
- No real payments or technician dispatching are connected.

## AI Usage Disclosure

AI assistance was used during development and is disclosed here in accordance with the assessment requirements.

**Tool used: ChatGPT (OpenAI)**

Used for:
- React component development and code assistance.
- Debugging and resolving implementation issues.
- CSS styling and responsive UI improvements.
- Reviewing application structure and suggesting improvements.
- Generating visual assets for the application.
- Preparing documentation and improving the README.

All project code was reviewed and integrated into the application by the developer.

## Development Time

**Actual time spent:** 36 hours

## Project Demonstration

**Screen recording:** https://drive.google.com/file/d/1Hgt0yn4CX-QxcyOn2J9rbU-BbSTVtMDr/view?usp=drivesdk

The recording will demonstrate the booking experience and explain an important part of the application's implementation.

---

## Author

**Sunrise Repairs — Frontend Development Assessment Project**

This is a fictional practice project developed for assessment purposes. Sunrise Repairs is not a real business.

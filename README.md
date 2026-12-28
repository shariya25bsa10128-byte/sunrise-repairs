# Sunrise Repairs

**A responsive home appliance repair booking application built with React and Vite.**

🌐 **Live Website:** https://sunriserepairs.netlify.app/

📦 **GitHub Repository:** https://github.com/shariya25bsa10128-byte/sunrise-repairs

🎥 **Project Demonstration:** [Watch the screen recording](https://drive.google.com/file/d/1Hgt0yn4CX-QxcyOn2J9rbU-BbSTVtMDr/view?usp=drivesdk)

---

## Overview

Sunrise Repairs is a frontend booking application developed for a fictional home appliance repair business based in Pune, India.

The project demonstrates how a traditional phone-call and paper-diary appointment process can be replaced with a simple digital booking experience.

Customers can select an appliance repair service, choose an available appointment date and time slot, enter their contact information, review their booking, and receive a confirmation with a booking reference.

The application also includes appointment management, customer profile features, booking tracking, and an administrative dashboard.

## Features

### 1. Customer Booking

- Browse four appliance repair services:
  - Air conditioner (AC)
  - Refrigerator
  - Washing machine
  - Geyser
- View service prices and visit charges.
- Select an appointment date.
- View available and unavailable time slots.
- Enter and validate customer details.
- Review booking information before confirmation.
- Receive a booking confirmation and reference.

### 2. Availability and Error Handling

- Load service and appointment information from a local JSON file.
- Simulate asynchronous data loading with a one-second delay.
- Simulate occasional loading failures.
- Display loading indicators and error feedback.
- Provide a retry option when data loading fails.
- Display an empty state when no appointment slots are available.
- Perform frontend appointment availability checks during booking.

### 3. Booking Management

- View booking history.
- Search, filter, and sort appointments.
- View booking statistics.
- Cancel and reschedule appointments.
- Track booking progress through a timeline.
- View booking details and estimated invoices.
- Access notifications and service completion information.

### 4. Customer Profile and Reviews

- View and update customer profile information.
- Validate profile details.
- View booking-related statistics.
- Submit ratings and reviews for completed appointments.

### 5. Administrative Dashboard

- View booking statistics.
- Search and filter booking records.
- Inspect individual booking details.
- Manage supported booking statuses.
- Export booking data as a CSV file.

### 6. User Interface

- Responsive layout for mobile and desktop screens.
- Consistent dark Midnight Orange theme.
- Custom homepage and booking-page imagery.
- Keyboard-accessible form controls and navigation.
- Clear loading, success, error, and empty-state feedback.

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and build tooling |
| JavaScript | Application logic |
| CSS3 | Styling and responsive layouts |
| React Router | Client-side navigation |
| Lucide React | Interface icons |
| Browser Local Storage | Local persistence of application data |
| JSON | Demonstration service and appointment data |

## Project Structure

```text
sunrise-repairs/
├── public/
│   ├── data/
│   │   └── booking-data.json
│   └── images/
├── src/
│   ├── assets/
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
├── netlify.toml
├── package.json
└── vite.config.js
```

The project uses separate components, hooks, services, utilities, and stylesheets to keep application responsibilities organized and maintainable.

## Getting Started

### Prerequisites

Make sure the following are installed:

- [Node.js](https://nodejs.org/) (LTS recommended)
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

Open the local URL displayed in your terminal to access the application.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Booking Data and Service Logic

The application retrieves its demonstration service and appointment information from:

`public/data/booking-data.json`

The data includes:

- Shop information.
- Appliance service names and prices.
- Visit charges.
- Appointment dates and times.
- Slot availability.

The booking data service simulates asynchronous loading using a one-second delay and an approximately 25% simulated failure probability.

This approach demonstrates frontend loading states, error handling, retry behavior, and separation of data-related logic from the user interface.

## Limitations and Omissions

Sunrise Repairs is a frontend assessment demonstration, not a production-ready booking platform.

The following limitations are intentional and documented:

- **No backend integration:** The application does not use a production database or server-side API.
- **Local persistence:** Booking records and customer information are stored in browser Local Storage.
- **No cross-device synchronization:** Data is not shared between different users or devices.
- **Frontend-only availability:** Appointment availability checks are performed on the client side. There is no atomic server-side protection against simultaneous bookings.
- **No authentication:** Customer and administrator authentication and authorization are not implemented.
- **Unprotected admin dashboard:** The administrative interface is a demonstration feature and is not secured by administrator login.
- **Sample operational data:** Technician assignments and service completion details use demonstration data.
- **Estimated invoices:** Invoice information represents estimated charges, not official tax invoices or payment receipts.
- **No payment integration:** Real payment processing and technician dispatching are not connected.

## AI Usage Disclosure

AI assistance was used during development and is disclosed in accordance with the assessment requirements.

**Tool used: ChatGPT (OpenAI)**

AI assistance was used for:

- React component development and implementation guidance.
- Debugging and resolving coding issues.
- CSS styling and responsive interface improvements.
- Reviewing application structure and suggesting improvements.
- Generating visual assets for the application.
- Preparing and refining project documentation.

The developer reviewed, integrated, and tested the resulting implementation as part of the development process.

## Development Time

**Actual development time: 	4-6 hours**

## Project Demonstration

The screen recording demonstrates the Sunrise Repairs application, its booking experience, important features, project structure, and an explanation of the booking service implementation.

🎥 **[Watch the Project Demonstration](https://drive.google.com/file/d/1Hgt0yn4CX-QxcyOn2J9rbU-BbSTVtMDr/view?usp=drivesdk)**


## Author

**Sunrise Repairs - Frontend Development Assessment Project**

This is a fictional practice project developed for assessment purposes. Sunrise Repairs is not a real business.

---

*Built with React, Vite, JavaScript, and CSS.*

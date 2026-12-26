
import {
  Sun,
  Receipt,
  CheckCircle2,
  CalendarDays,
  Clock3,
  UserRound,
  Phone,
  Wrench,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import "../styles/booking-invoice.css";

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();

  date.setHours(hours, minutes, 0, 0);

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function formatCurrency(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

export default function BookingInvoice({ booking }) {
  const invoiceDate = booking.createdAt
    ? formatDate(booking.createdAt.slice(0, 10))
    : formatDate(booking.date);

  return (
    <section className="booking-invoice" id="booking-invoice">
      <div className="invoice-top-accent" />

      {/* Brand header */}
      <header className="invoice-header">
        <div className="invoice-brand">
          <span className="invoice-brand-icon">
            <Sun size={27} strokeWidth={2} />
          </span>

          <div>
            <strong>
              sunrise<span>repairs</span>
            </strong>
            <small>HOME SERVICE, MADE SIMPLE</small>
          </div>
        </div>

        <div className="invoice-status">
          <CheckCircle2 size={15} />
          <span>CONFIRMED</span>
        </div>
      </header>

      {/* Invoice heading */}
      <div className="invoice-title-row">
        <div>
          <span className="invoice-eyebrow">
            YOUR BOOKING DETAILS
          </span>

          <h2>Booking Invoice</h2>

          <p>
            Everything you need for your upcoming service.
          </p>
        </div>

        <div className="invoice-title-icon">
          <Receipt size={30} />
        </div>
      </div>

      {/* Reference details */}
      <div className="invoice-meta-grid">
        <div className="invoice-meta-item">
          <span>BOOKING REFERENCE</span>
          <strong>{booking.reference}</strong>
        </div>

        <div className="invoice-meta-item">
          <span>ISSUED ON</span>
          <strong>{invoiceDate}</strong>
        </div>
      </div>

      {/* Appointment highlight */}
      <section className="invoice-appointment">
        <div className="invoice-appointment-heading">
          <span className="invoice-appointment-icon">
            <CalendarDays size={19} />
          </span>

          <div>
            <span>YOUR APPOINTMENT</span>
            <strong>Service visit scheduled</strong>
          </div>

          <Sparkles className="invoice-appointment-sparkle" size={20} />
        </div>

        <div className="invoice-appointment-details">
          <div>
            <span>DATE</span>
            <strong>{formatDate(booking.date)}</strong>
          </div>

          <div>
            <span>TIME</span>
            <strong>
              <Clock3 size={15} />
              {formatTime(booking.time)}
            </strong>
          </div>
        </div>
      </section>

      {/* Customer information */}
      <section className="invoice-section">
        <div className="invoice-section-heading">
          <h3>Customer information</h3>
          <span>01</span>
        </div>

        <div className="invoice-customer-grid">
          <div className="invoice-information-row">
            <span className="invoice-info-icon">
              <UserRound size={17} />
            </span>

            <div>
              <small>Customer name</small>
              <strong>{booking.name}</strong>
            </div>
          </div>

          <div className="invoice-information-row">
            <span className="invoice-info-icon">
              <Phone size={17} />
            </span>

            <div>
              <small>Phone number</small>
              <strong>{booking.phone}</strong>
            </div>
          </div>

          <div className="invoice-information-row">
            <span className="invoice-info-icon">
              <MapPin size={17} />
            </span>

            <div>
              <small>Service location</small>
              <strong>Pune, Maharashtra</strong>
            </div>
          </div>
        </div>
      </section>

      {/* Service information */}
      <section className="invoice-section">
        <div className="invoice-section-heading">
          <h3>Selected service</h3>
          <span>02</span>
        </div>

        <div className="invoice-service-card">
          <span className="invoice-service-icon">
            <Wrench size={21} />
          </span>

          <div className="invoice-service-details">
            <strong>{booking.serviceName}</strong>
            <small>Professional home appliance repair</small>
          </div>

          <ArrowUpRight size={19} className="invoice-service-arrow" />
        </div>
      </section>

      {/* Price breakdown */}
      <section className="invoice-section invoice-charges-section">
        <div className="invoice-section-heading">
          <h3>Price breakdown</h3>
          <span>03</span>
        </div>

        <div className="invoice-price-table">
          <div className="invoice-price-row">
            <span>{booking.serviceName}</span>
            <strong>{formatCurrency(booking.servicePrice)}</strong>
          </div>

          <div className="invoice-price-row">
            <span>Visit fee</span>
            <strong>{formatCurrency(booking.visitFee)}</strong>
          </div>

          <div className="invoice-price-divider" />

          <div className="invoice-total-row">
            <div>
              <span>Estimated total</span>
              <small>Inclusive of listed charges</small>
            </div>

            <strong>{formatCurrency(booking.total)}</strong>
          </div>
        </div>
      </section>

      {/* Payment disclaimer */}
      <div className="invoice-payment-note">
        <span>
          <ShieldCheck size={20} />
        </span>

        <div>
          <strong>Payment information</strong>
          <p>
            This is a demonstration invoice. No payment has
            been collected or processed.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="invoice-footer">
        <div className="invoice-footer-brand">
          <Sun size={17} />
          <strong>Thank you for choosing Sunrise Repairs!</strong>
        </div>

        <span>Making home repairs a little easier.</span>
      </footer>
    </section>
  );
}

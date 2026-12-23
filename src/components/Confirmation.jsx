
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function Confirmation({ booking, onRestart }) {
  const formatDate = (date) =>
    new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

  const formatTime = (time) => {
    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes));

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <main className="status-page">
      <section className="confirmation-card">
        <div className="success-icon">
          <CheckCircle2 size={42} />
        </div>

        <p className="eyebrow">SUNRISE REPAIRS</p>
        <h1>Booking confirmed!</h1>

        <p>
          Thank you, {booking.customer.name}. Your appointment
          details are ready.
        </p>

        <div className="booking-reference">
          <span>BOOKING REFERENCE</span>
          <strong>{booking.id}</strong>
        </div>

        <div className="confirmation-details">
          <p>{booking.service.name}</p>
          <p>{formatDate(booking.date)}</p>
          <p>{formatTime(booking.time)}</p>
          <p>₹{booking.total} total</p>
        </div>

        <button className="primary-button" onClick={onRestart}>
          Book another service <ArrowRight size={17} />
        </button>
      </section>
    </main>
  );
}

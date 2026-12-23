
import { Home, ShieldCheck } from "lucide-react";

export default function BookingSummary({
  service,
  date,
  time,
  visitFee,
  total,
}) {
  return (
    <aside className="booking-aside">
      <div className="aside-top">
        <span className="aside-icon">
          <Home size={21} />
        </span>
        <span>YOUR APPOINTMENT</span>
      </div>

      <h2>Booking summary</h2>
      <p className="aside-description">
        Here's a quick look at your service.
      </p>

      <div className="summary-line">
        <span>Selected service</span>
        <strong>{service?.name || "Not selected"}</strong>
      </div>

      <div className="summary-line">
        <span>Appointment date</span>
        <strong>{date || "Not selected"}</strong>
      </div>

      <div className="summary-line">
        <span>Appointment time</span>
        <strong>{time || "Not selected"}</strong>
      </div>

      <div className="summary-divider" />

      <div className="summary-line">
        <span>Repair service</span>
        <strong>{service ? `₹${service.price}` : "—"}</strong>
      </div>

      <div className="summary-line">
        <span>Visit fee</span>
        <strong>₹{visitFee}</strong>
      </div>

      <div className="total-line">
        <span>Total amount</span>
        <strong>{service ? `₹${total}` : "—"}</strong>
      </div>

      <div className="trust-note">
        <ShieldCheck size={19} />
        <span>Transparent pricing. No hidden charges.</span>
      </div>
    </aside>
  );
}

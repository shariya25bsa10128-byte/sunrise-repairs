
import {
  CalendarDays,
  Clock3,
  Wrench,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
  CircleDashed,
} from "lucide-react";

import "../styles/booking-summary.css";

function formatDate(dateString) {
  if (!dateString) return "Not selected";

  const date = new Date(`${dateString}T12:00:00`);

  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatTime(time) {
  if (!time) return "Not selected";

  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date();

  date.setHours(hours, minutes, 0, 0);

  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

function SummaryRow({ icon: Icon, label, value, complete }) {
  return (
    <div className="summary-detail-row">
      <span className="summary-detail-icon">
        <Icon size={17} />
      </span>

      <div className="summary-detail-copy">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>

      {complete ? (
        <CheckCircle2
          size={17}
          className="summary-complete-icon"
        />
      ) : (
        <CircleDashed
          size={17}
          className="summary-pending-icon"
        />
      )}
    </div>
  );
}

export default function BookingSummary({
  service,
  date,
  slot,
  visitFee = 199,
}) {
  const hasService = Boolean(service);
  const hasDate = Boolean(date);
  const hasSlot = Boolean(slot);

  const servicePrice = hasService ? service.price : 0;
  const total = hasService ? servicePrice + visitFee : null;

  const completedSteps = [
    hasService,
    hasDate,
    hasSlot,
  ].filter(Boolean).length;

  return (
    <section className="live-summary">
      <div className="live-summary-header">
        <div className="live-summary-icon">
          <CalendarDays size={23} />
        </div>

        <div>
          <span className="summary-eyebrow">
            YOUR APPOINTMENT
          </span>

          <h3>Booking summary</h3>
        </div>
      </div>

      <div className="summary-progress-info">
        <span>Your booking progress</span>
        <strong>{completedSteps}/3 completed</strong>
      </div>

      <div
        className="summary-progress-track"
        role="progressbar"
        aria-label="Booking summary progress"
        aria-valuemin={0}
        aria-valuemax={3}
        aria-valuenow={completedSteps}
      >
        <div
          className="summary-progress-fill"
          style={{
            width: `${(completedSteps / 3) * 100}%`,
          }}
        />
      </div>

      <div className="summary-details">
        <SummaryRow
          icon={Wrench}
          label="Selected service"
          value={service?.name || "Choose an appliance"}
          complete={hasService}
        />

        <SummaryRow
          icon={CalendarDays}
          label="Appointment date"
          value={formatDate(date)}
          complete={hasDate}
        />

        <SummaryRow
          icon={Clock3}
          label="Appointment time"
          value={formatTime(slot?.time)}
          complete={hasSlot}
        />
      </div>

      <div className="summary-divider" />

      <div className="summary-price-heading">
        <strong>Price breakdown</strong>
        <span>Estimated charges</span>
      </div>

      <div className="summary-price-row">
        <span>Service charge</span>

        <strong>
          {hasService
            ? `₹${servicePrice.toLocaleString("en-IN")}`
            : "—"}
        </strong>
      </div>

      <div className="summary-price-row">
        <span>Visit fee</span>
        <strong>
          ₹{visitFee.toLocaleString("en-IN")}
        </strong>
      </div>

      <div className="summary-divider" />

      <div className="summary-total-row">
        <div>
          <strong>Estimated total</strong>
          <span>
            {hasService
              ? "Inclusive of visit fee"
              : "Choose a service to calculate"}
          </span>
        </div>

        <strong className="summary-total-amount">
          {total !== null
            ? `₹${total.toLocaleString("en-IN")}`
            : "—"}
        </strong>
      </div>

      {!hasService || !hasDate || !hasSlot ? (
        <div className="summary-next-step">
          <CircleDashed size={17} />

          <p>
            {!hasService
              ? "Start by choosing the appliance you need repaired."
              : !hasDate
                ? "Now choose a convenient appointment date."
                : "Great! Select an available time slot to continue."}
          </p>
        </div>
      ) : (
        <div className="summary-ready">
          <CheckCircle2 size={17} />
          Your appointment selection is complete!
        </div>
      )}

      <div className="summary-security-note">
        <ShieldCheck size={16} />
        <span>
          No payment required. Review your details before confirming.
        </span>
      </div>
    </section>
  );
}

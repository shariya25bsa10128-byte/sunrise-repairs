
import {
  CheckCircle2,
  CalendarDays,
  Wrench,
  Award,
  XCircle,
  Clock3,
  Circle,
} from "lucide-react";

import "../styles/booking-tracking.css";

function getAppointmentDate(booking) {
  if (!booking?.date || !booking?.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  const date = new Date(year, month - 1, day, hours, minutes);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatTimelineDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatAppointmentTime(date) {
  if (!date) return "Time unavailable";

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function TimelineStep({
  icon: Icon,
  title,
  description,
  date,
  completed,
  current,
}) {
  return (
    <div
      className={`tracking-step ${
        completed ? "tracking-step-completed" : ""
      } ${current ? "tracking-step-current" : ""}`}
    >
      <div className="tracking-step-marker">
        {completed ? (
          <CheckCircle2 size={19} />
        ) : (
          <Icon size={19} />
        )}
      </div>

      <div className="tracking-step-content">
        <div className="tracking-step-heading">
          <strong>{title}</strong>

          {completed && (
            <span className="tracking-step-badge">
              Completed
            </span>
          )}

          {current && (
            <span className="tracking-step-badge tracking-badge-upcoming">
              Upcoming
            </span>
          )}
        </div>

        <p>{description}</p>

        {date && (
          <span className="tracking-step-date">{date}</span>
        )}
      </div>
    </div>
  );
}

export default function BookingTrackingTimeline({ booking }) {
  if (!booking) return null;

  const isCancelled = booking.status === "cancelled";
  const isCompleted = booking.status === "completed";

  const appointmentDate = getAppointmentDate(booking);

  const appointmentHasPassed =
    appointmentDate &&
    appointmentDate.getTime() < Date.now();

  const appointmentLabel = appointmentDate
    ? `${appointmentDate.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })} · ${formatAppointmentTime(appointmentDate)}`
    : "Appointment date unavailable";

  const completionLabel = formatTimelineDate(
    booking.completedAt
  );

  if (isCancelled) {
    return (
      <section className="booking-tracking">
        <div className="tracking-heading">
          <div className="tracking-heading-icon">
            <XCircle size={20} />
          </div>

          <div>
            <h4>Appointment tracking</h4>
            <p>Your booking journey</p>
          </div>
        </div>

        <div className="tracking-cancelled">
          <XCircle size={20} />

          <div>
            <strong>Appointment cancelled</strong>
            <p>
              This booking is no longer scheduled for a service visit.
            </p>

            {booking.cancelledAt && (
              <span>
                Cancelled on {formatTimelineDate(booking.cancelledAt)}
              </span>
            )}
          </div>
        </div>

        <div className="tracking-cancelled-reference">
          <CheckCircle2 size={16} />
          Original booking: {booking.reference}
        </div>
      </section>
    );
  }

  const steps = [
    {
      icon: CheckCircle2,
      title: "Booking confirmed",
      description: "Your repair booking has been successfully confirmed.",
      date: formatTimelineDate(booking.createdAt),
      completed: true,
    },
    {
      icon: CalendarDays,
      title: "Appointment scheduled",
      description: "Your service date and time have been reserved.",
      date: appointmentLabel,
      completed: true,
    },
    {
      icon: Wrench,
      title: "Technician visit",
      description: isCompleted
        ? "Your scheduled service visit has been completed."
        : appointmentHasPassed
        ? "The scheduled appointment time has passed. Service completion has not yet been recorded."
        : "Your scheduled service visit is coming up.",
      date: appointmentLabel,
      completed: isCompleted,
      current: !isCompleted && !appointmentHasPassed,
    },
    {
      icon: Award,
      title: "Service completed",
      description: isCompleted
        ? "Your repair appointment has been marked as completed."
        : "This step will be updated once the appointment is marked completed.",
      date: completionLabel,
      completed: isCompleted,
      current: false,
    },
  ];

  return (
    <section className="booking-tracking">
      <div className="tracking-heading">
        <div className="tracking-heading-icon">
          <Clock3 size={20} />
        </div>

        <div>
          <h4>Appointment tracking</h4>
          <p>Follow your repair journey, step by step.</p>
        </div>
      </div>

      <div className="tracking-timeline">
        {steps.map((step, index) => (
          <TimelineStep
            key={step.title}
            {...step}
            current={
              step.current ||
              (!isCompleted &&
                appointmentHasPassed &&
                index === 2)
            }
          />
        ))}
      </div>

      <div className="tracking-footer">
        <Circle size={9} fill="currentColor" />
        {isCompleted
          ? "Your appointment journey is complete."
          : appointmentHasPassed
          ? "Awaiting completion update."
          : "Your appointment is scheduled."}
      </div>
    </section>
  );
}

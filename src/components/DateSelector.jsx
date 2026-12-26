
import { CalendarDays, Check, Clock3, Ban } from "lucide-react";

function formatDate(dateString) {
  const date = new Date(`${dateString}T12:00:00`);

  return {
    day: new Intl.DateTimeFormat("en-IN", {
      weekday: "short",
    }).format(date),

    date: new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
    }).format(date),

    month: new Intl.DateTimeFormat("en-IN", {
      month: "short",
    }).format(date),
  };
}

export default function DateSelector({
  dates,
  slots,
  selectedDate,
  onSelect,
}) {
  return (
    <section className="booking-section" aria-labelledby="date-heading">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            <CalendarDays size={13} />
            PICK A CONVENIENT DAY
          </span>

          <h2 id="date-heading">Choose your date</h2>

          <p>Select a day that works best for you.</p>
        </div>

        <span className="section-step">02 / 04</span>
      </div>

      <div className="date-grid">
        {dates.map((dateString) => {
          const formatted = formatDate(dateString);

          const availableCount = slots.filter(
            (slot) => slot.date === dateString && slot.free
          ).length;

          const hasAvailability = availableCount > 0;
          const isSelected = selectedDate === dateString;

          return (
            <button
              key={dateString}
              type="button"
              disabled={!hasAvailability}
              className={`date-card ${
                isSelected ? "selected" : ""
              } ${!hasAvailability ? "unavailable" : ""}`}
              onClick={() => onSelect(dateString)}
              aria-pressed={isSelected}
              aria-label={`${formatted.day}, ${formatted.date} ${formatted.month}, ${
                hasAvailability
                  ? `${availableCount} slots available`
                  : "fully booked"
              }`}
            >
              <span className="date-day">{formatted.day}</span>

              <span className="date-number">{formatted.date}</span>

              <span className="date-month">{formatted.month}</span>

              <span
                className={`date-availability ${
                  hasAvailability ? "available" : "unavailable"
                }`}
              >
                {hasAvailability ? (
                  <>
                    <Clock3 size={11} />
                    {availableCount} slots left
                  </>
                ) : (
                  <>
                    <Ban size={11} />
                    Fully booked
                  </>
                )}
              </span>

              {isSelected && (
                <span className="date-check" aria-hidden="true">
                  <Check size={12} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}

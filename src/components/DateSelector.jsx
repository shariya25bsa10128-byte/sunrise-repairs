
import { CalendarDays } from "lucide-react";

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

export default function DateSelector({
  dates,
  slots,
  selectedDate,
  onSelect,
}) {
  return (
    <div className="date-selection">
      <h3 className="field-heading">Available dates</h3>

      <div className="date-grid">
        {dates.map((date) => {
          const count = slots.filter(
            (slot) => slot.date === date && slot.free
          ).length;

          return (
            <button
              key={date}
              type="button"
              className={`date-card ${
                selectedDate === date ? "selected" : ""
              }`}
              onClick={() => onSelect(date)}
              aria-pressed={selectedDate === date}
            >
              <strong>{formatDate(date)}</strong>
              <small>
                {count ? `${count} slots available` : "Fully booked"}
              </small>
            </button>
          );
        })}
      </div>
    </div>
  );
}

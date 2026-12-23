
import { CalendarDays, Clock3 } from "lucide-react";

function formatTime(time) {
  const [hours, minutes] = time.split(":");
  const date = new Date();
  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export default function SlotSelector({
  slots,
  selectedSlot,
  onSelect,
}) {
  if (slots.length === 0) {
    return (
      <div className="empty-state" role="status">
        <CalendarDays size={27} />
        <strong>No free slots on this day</strong>
        <p>Try another date to find a convenient appointment.</p>
      </div>
    );
  }

  return (
    <div className="slot-selection">
      <h3 className="field-heading">Available time slots</h3>

      <div className="slot-grid">
        {slots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            className={`slot-card ${
              selectedSlot === slot.id ? "selected" : ""
            }`}
            onClick={() => onSelect(slot.id)}
            aria-pressed={selectedSlot === slot.id}
          >
            <Clock3 size={16} />
            {formatTime(slot.time)}
          </button>
        ))}
      </div>
    </div>
  );
}

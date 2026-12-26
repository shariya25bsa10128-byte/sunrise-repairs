
import {
  Clock3,
  CheckCircle2,
  CalendarX,
  CalendarDays,
  CircleCheck,
  Ban,
} from "lucide-react";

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

export default function SlotGrid({
  slots,
  selectedSlot,
  selectedDate,
  onSelect,
  loading = false,
}) {
  if (loading) {
    return (
      <section className="booking-section" aria-live="polite">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">
              <Clock3 size={13} />
              PICK YOUR TIME
            </span>

            <h2>Finding available times</h2>
            <p>Please wait while we check the schedule.</p>
          </div>
        </div>

        <div className="slot-grid" aria-label="Loading available slots">
          {[1, 2, 3, 4].map((item) => (
            <div className="slot-skeleton" key={item} />
          ))}
        </div>
      </section>
    );
  }

  const dateSlots = selectedDate
    ? slots.filter((slot) => slot.date === selectedDate)
    : [];

  const availableSlots = dateSlots.filter((slot) => slot.free);

  const bookedSlots = dateSlots.filter((slot) => !slot.free);

  const isSelectedSlotAvailable = availableSlots.some(
    (slot) => slot.id === selectedSlot
  );

  return (
    <section className="booking-section" aria-labelledby="slot-heading">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            <Clock3 size={13} />
            PICK YOUR TIME
          </span>

          <h2 id="slot-heading">Choose a time slot</h2>

          <p>
            {!selectedDate
              ? "Choose an appointment date first."
              : availableSlots.length > 0
                ? `${availableSlots.length} of ${dateSlots.length} appointment times available.`
                : "There are no appointments available on this day."}
          </p>
        </div>

        <span className="section-step">03 / 04</span>
      </div>

      {!selectedDate ? (
        <div className="empty-slots" role="status">
          <span className="empty-slots-icon">
            <CalendarDays size={25} />
          </span>

          <h3>Select a date first</h3>

          <p>
            Choose your preferred appointment day above
            to see the available time slots.
          </p>
        </div>
      ) : availableSlots.length === 0 ? (
        <div className="empty-slots" role="status">
          <span className="empty-slots-icon">
            <CalendarX size={25} />
          </span>

          <h3>No slots available</h3>

          <p>
            This day is fully booked. Please choose another
            date to find an available appointment.
          </p>
        </div>
      ) : (
        <>
          <div className="slot-availability-summary">
            <span className="slot-availability-indicator">
              <CircleCheck size={15} />
              {availableSlots.length} slots available
            </span>

            {bookedSlots.length > 0 && (
              <span className="slot-booked-count">
                {bookedSlots.length} booked
              </span>
            )}
          </div>

          <div className="slot-grid" aria-label="Appointment time slots">
            {dateSlots.map((slot) => {
              const isSelected = selectedSlot === slot.id;

              return (
                <button
                  key={slot.id}
                  type="button"
                  disabled={!slot.free}
                  className={`slot-card ${
                    isSelected ? "selected" : ""
                  } ${!slot.free ? "unavailable" : ""}`}
                  onClick={() => onSelect(slot.id)}
                  aria-pressed={isSelected}
                  aria-label={`${formatTime(slot.time)}, ${
                    isSelected
                      ? "selected"
                      : slot.free
                        ? "available"
                        : "booked"
                  }`}
                >
                  <span className="slot-time">
                    {formatTime(slot.time)}
                  </span>

                  <span className="slot-status">
                    {isSelected ? (
                      <>
                        <CheckCircle2 size={13} />
                        Selected
                      </>
                    ) : slot.free ? (
                      <>
                        <CircleCheck size={13} />
                        Available
                      </>
                    ) : (
                      <>
                        <Ban size={12} />
                        Booked
                      </>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {isSelectedSlotAvailable && (
            <p className="slot-selection-feedback" role="status">
              <CheckCircle2 size={15} />
              Great! Your preferred appointment time is selected.
            </p>
          )}

          <div className="slot-legend" aria-label="Slot status legend">
            <span>
              <i className="legend-dot legend-available" />
              Available
            </span>

            <span>
              <i className="legend-dot legend-selected" />
              Selected
            </span>

            <span>
              <i className="legend-dot legend-booked" />
              Booked
            </span>
          </div>
        </>
      )}
    </section>
  );
}


import { useMemo, useState } from "react";

import {
  History,
  CalendarDays,
  Clock3,
  IndianRupee,
  ChevronDown,
  ChevronUp,
  Receipt,
  UserRound,
  CheckCircle2,
  XCircle,
  Ban,
  AlertTriangle,
  Search,
  ArrowUpDown,
  Filter,
  ClipboardList,
  RotateCcw,
  CalendarClock,
  Check,
  X,
  Award,
} from "lucide-react";

import "../styles/booking-history.css";
import "../styles/booking-history-enhancements.css";
import "../styles/booking-rescheduling.css";
import "../styles/booking-completion.css";

import BookingTrackingTimeline from "./BookingTrackingTimeline";
import TechnicianAssignment from "./TechnicianAssignment";
import ServiceCompletionReport from "./ServiceCompletionReport";

const IS_DEVELOPMENT = import.meta.env.DEV;

const FILTERS = ["all", "confirmed", "completed", "cancelled"];

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function getAppointmentDate(booking) {
  if (!booking?.date || !booking?.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  const date = new Date(year, month - 1, day, hours, minutes);

  return Number.isNaN(date.getTime()) ? null : date;
}

function formatDate(dateString) {
  if (!dateString) return "Date unavailable";

  const date = getAppointmentDate({
    date: dateString,
    time: "00:00",
  });

  if (!date) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatTime(timeString) {
  if (!timeString) return "Time unavailable";

  const [hours, minutes] = timeString.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return "Time unavailable";
  }

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

function isAppointmentPast(booking) {
  const date = getAppointmentDate(booking);

  return date !== null && date.getTime() < Date.now();
}

function getStatusDetails(status) {
  switch (status) {
    case "cancelled":
      return {
        label: "Cancelled",
        className: "status-cancelled",
        icon: XCircle,
      };

    case "completed":
      return {
        label: "Completed",
        className: "status-completed",
        icon: Award,
      };

    default:
      return {
        label: "Confirmed",
        className: "",
        icon: CheckCircle2,
      };
  }
}

function BookingDetails({ booking }) {
  return (
    <div className="history-booking-details">
      <div>
        <UserRound size={16} />
        <span>Customer</span>
        <strong>{booking.name || "Customer"}</strong>
      </div>

      <div>
        <Receipt size={16} />
        <span>Service charge</span>
        <strong>{formatCurrency(booking.servicePrice)}</strong>
      </div>

      <div>
        <IndianRupee size={16} />
        <span>Visit fee</span>
        <strong>{formatCurrency(booking.visitFee)}</strong>
      </div>

      <div className="history-detail-total">
        <strong>Total estimated amount</strong>
        <strong>{formatCurrency(booking.total)}</strong>
      </div>

      {booking.previousAppointment && (
        <div>
          <RotateCcw size={16} />
          <span>Previous appointment</span>
          <strong>
            {formatDate(booking.previousAppointment.date)}
          </strong>
        </div>
      )}

      {booking.completedAt && (
        <div>
          <CheckCircle2 size={16} />
          <span>Completed on</span>
          <strong>
            {new Date(booking.completedAt).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
              }
            )}
          </strong>
        </div>
      )}

      {booking.cancelledAt && (
        <div>
          <XCircle size={16} />
          <span>Cancelled on</span>
          <strong>
            {new Date(booking.cancelledAt).toLocaleDateString(
              "en-IN",
              {
                day: "numeric",
                month: "short",
                year: "numeric",
              }
            )}
          </strong>
        </div>
      )}
    </div>
  );
}

function ReschedulePanel({
  booking,
  slots,
  onReschedule,
  onClose,
}) {
  const [selectedSlot, setSelectedSlot] = useState("");
  const [message, setMessage] = useState("");

  const availableSlots = useMemo(() => {
    const occupiedSlots = new Set(
      bookingsForOccupancy(slots, booking)
    );

    return slots.filter(
      (slot) =>
        slot.free &&
        !occupiedSlots.has(slot.id) &&
        slot.id !== `${booking.date}T${booking.time}`
    );
  }, [slots, booking]);

  const groupedSlots = useMemo(() => {
    return availableSlots.reduce((groups, slot) => {
      if (!groups[slot.date]) groups[slot.date] = [];
      groups[slot.date].push(slot);

      return groups;
    }, {});
  }, [availableSlots]);

  const handleSubmit = () => {
    if (!selectedSlot) {
      setMessage("Please select a new appointment slot.");
      return;
    }

    const success = onReschedule(booking.reference, selectedSlot);

    if (!success) {
      setMessage(
        "This slot is no longer available. Please choose another."
      );
      return;
    }

    onClose();
  };

  return (
    <div className="history-reschedule-panel">
      <div className="history-reschedule-heading">
        <div>
          <CalendarClock size={19} />
          <strong>Reschedule appointment</strong>
        </div>

        <button
          type="button"
          className="history-panel-close"
          onClick={onClose}
          aria-label="Close rescheduling"
        >
          <X size={17} />
        </button>
      </div>

      <p className="history-reschedule-description">
        Choose another available date and time for your appointment.
      </p>

      {Object.keys(groupedSlots).length > 0 ? (
        <div className="history-reschedule-dates">
          {Object.entries(groupedSlots).map(([date, dateSlots]) => (
            <div
              className="history-reschedule-date-group"
              key={date}
            >
              <strong>{formatDate(date)}</strong>

              <div className="history-reschedule-slot-grid">
                {dateSlots.map((slot) => (
                  <button
                    type="button"
                    key={slot.id}
                    className={
                      selectedSlot === slot.id
                        ? "history-reschedule-slot selected"
                        : "history-reschedule-slot"
                    }
                    onClick={() => {
                      setSelectedSlot(slot.id);
                      setMessage("");
                    }}
                  >
                    <Clock3 size={13} />
                    {formatTime(slot.time)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="history-reschedule-empty">
          No other available appointment slots were found.
        </p>
      )}

      {message && (
        <p className="history-reschedule-message" role="alert">
          {message}
        </p>
      )}

      <div className="history-reschedule-actions">
        <button
          type="button"
          className="history-reschedule-cancel"
          onClick={onClose}
        >
          Keep current slot
        </button>

        <button
          type="button"
          className="history-reschedule-confirm"
          onClick={handleSubmit}
          disabled={!selectedSlot}
        >
          <Check size={15} />
          Confirm new slot
        </button>
      </div>
    </div>
  );
}

function bookingsForOccupancy(slots, booking) {
  return slots
    .filter(
      (slot) =>
        slot.date === booking.date &&
        slot.time === booking.time
    )
    .map((slot) => slot.id);
}

function BookingCard({
  booking,
  slots,
  expanded,
  onToggle,
  onCancel,
  onReschedule,
  onComplete,
}) {
  const [showCancelConfirmation, setShowCancelConfirmation] =
    useState(false);

  const [showReschedule, setShowReschedule] = useState(false);

  const isCancelled = booking.status === "cancelled";
  const isCompleted = booking.status === "completed";
  const isConfirmed = booking.status === "confirmed";

  const canComplete =
    isConfirmed &&
    (isAppointmentPast(booking) || IS_DEVELOPMENT);

  const status = getStatusDetails(booking.status);
  const StatusIcon = status.icon;

  const handleComplete = () => {
    const isPast = isAppointmentPast(booking);

    const message = isPast
      ? "Mark this appointment as completed?"
      : "Development testing: mark this future appointment as completed so you can test the customer review feature?";

    if (!window.confirm(message)) return;

    onComplete(booking.reference);
  };

  return (
    <article
      className={`history-booking-card ${
        isCancelled ? "history-cancelled" : ""
      }`}
    >
      <div className="history-booking-main">
        <div className="history-booking-info">
          <span
            className={`history-booking-status ${status.className}`}
          >
            <StatusIcon size={14} />
            {status.label}
          </span>

          <h3>{booking.serviceName || "Repair service"}</h3>

          <span className="history-reference">
            Reference: {booking.reference}
          </span>
        </div>

        <div className="history-booking-price">
          <strong>{formatCurrency(booking.total)}</strong>
          <span>Estimated total</span>
        </div>
      </div>

      <div className="history-booking-meta">
        <span>
          <CalendarDays size={15} />
          {formatDate(booking.date)}
        </span>

        <span>
          <Clock3 size={15} />
          {formatTime(booking.time)}
        </span>
      </div>

      <button
        type="button"
        className="history-details-button"
        onClick={onToggle}
        aria-expanded={expanded}
      >
        {expanded ? (
          <>
            Hide details <ChevronUp size={16} />
          </>
        ) : (
          <>
            View booking details <ChevronDown size={16} />
          </>
        )}
      </button>

      {expanded && (
        <>
          <BookingDetails booking={booking} />

          <BookingTrackingTimeline booking={booking} />

          <TechnicianAssignment booking={booking} />

          {isCompleted && (
            <ServiceCompletionReport booking={booking} />
          )}
        </>
      )}

      {isCancelled && (
        <div className="history-cancelled-message">
          <Ban size={15} />
          This appointment has been cancelled.
        </div>
      )}

      {isCompleted && (
        <div className="history-completed-message">
          <Award size={16} />
          Appointment completed successfully.
        </div>
      )}

      {isConfirmed && (
        <div className="history-card-actions">
          {canComplete && (
            <button
              type="button"
              className="history-complete-button"
              onClick={handleComplete}
            >
              <CheckCircle2 size={15} />
              Mark completed
            </button>
          )}

          <button
            type="button"
            className="history-reschedule-button"
            onClick={() => {
              setShowReschedule((previous) => !previous);
              setShowCancelConfirmation(false);
            }}
          >
            <CalendarClock size={15} />
            Reschedule
          </button>

          <button
            type="button"
            className="history-cancel-button"
            onClick={() => {
              setShowCancelConfirmation((previous) => !previous);
              setShowReschedule(false);
            }}
          >
            <Ban size={15} />
            Cancel booking
          </button>
        </div>
      )}

      {showCancelConfirmation && isConfirmed && (
        <div className="history-cancel-confirmation">
          <div className="cancel-warning">
            <AlertTriangle size={19} />

            <div>
              <strong>Cancel this appointment?</strong>
              <p>
                This action will mark your booking as cancelled.
                You cannot undo this action from the dashboard.
              </p>
            </div>
          </div>

          <div className="cancel-confirm-actions">
            <button
              type="button"
              className="cancel-keep-button"
              onClick={() => setShowCancelConfirmation(false)}
            >
              Keep booking
            </button>

            <button
              type="button"
              className="cancel-confirm-button"
              onClick={() => {
                onCancel(booking.reference);
                setShowCancelConfirmation(false);
              }}
            >
              Yes, cancel
            </button>
          </div>
        </div>
      )}

      {showReschedule && isConfirmed && (
        <ReschedulePanel
          booking={booking}
          slots={slots}
          onReschedule={onReschedule}
          onClose={() => setShowReschedule(false)}
        />
      )}
    </article>
  );
}

export default function BookingHistory({
  bookings = [],
  slots = [],
  onCancelBooking,
  onRescheduleBooking,
  onCompleteBooking,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [expandedBooking, setExpandedBooking] = useState(null);

  const stats = useMemo(() => {
    return {
      total: bookings.length,
      confirmed: bookings.filter(
        (booking) => booking.status === "confirmed"
      ).length,
      completed: bookings.filter(
        (booking) => booking.status === "completed"
      ).length,
      cancelled: bookings.filter(
        (booking) => booking.status === "cancelled"
      ).length,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    const results = bookings.filter((booking) => {
      const matchesFilter =
        activeFilter === "all" ||
        (booking.status || "confirmed") === activeFilter;

      const matchesSearch =
        !normalizedSearch ||
        [
          booking.name,
          booking.serviceName,
          booking.reference,
          booking.phone,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(normalizedSearch)
          );

      return matchesFilter && matchesSearch;
    });

    return results.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    });
  }, [bookings, searchTerm, activeFilter, sortOrder]);

  const resetFilters = () => {
    setSearchTerm("");
    setActiveFilter("all");
    setSortOrder("newest");
  };

  return (
    <section className="booking-history-section">
      <div className="booking-history-heading">
        <div className="booking-history-title">
          <div className="history-icon">
            <History size={21} />
          </div>

          <div>
            <h2>Booking history</h2>
            <p>Manage and review all your repair appointments.</p>
          </div>
        </div>

        <span className="history-count">
          {bookings.length}{" "}
          {bookings.length === 1 ? "appointment" : "appointments"}
        </span>
      </div>

      <div className="history-stats-grid">
        <article className="history-stat-card">
          <div className="history-stat-icon stat-total-icon">
            <ClipboardList size={20} />
          </div>

          <div>
            <strong>{stats.total}</strong>
            <span>Total bookings</span>
          </div>
        </article>

        <article className="history-stat-card">
          <div className="history-stat-icon stat-confirmed-icon">
            <CheckCircle2 size={20} />
          </div>

          <div>
            <strong>{stats.confirmed}</strong>
            <span>Confirmed</span>
          </div>
        </article>

        <article className="history-stat-card">
          <div className="history-stat-icon stat-cancelled-icon">
            <XCircle size={20} />
          </div>

          <div>
            <strong>{stats.cancelled}</strong>
            <span>Cancelled</span>
          </div>
        </article>
      </div>

      <div className="history-toolbar">
        <div className="history-search-wrapper">
          <Search size={17} />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search service, reference or customer..."
            aria-label="Search booking history"
          />

          {searchTerm && (
            <button
              type="button"
              className="history-search-clear"
              onClick={() => setSearchTerm("")}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="history-sort-wrapper">
          <ArrowUpDown size={16} />

          <select
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
            aria-label="Sort bookings"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      <div className="history-filter-section">
        <div className="history-filter-label">
          <Filter size={15} />
          Filter appointments
        </div>

        <div className="history-filter-tabs">
          {FILTERS.map((filter) => {
            const count =
              filter === "all"
                ? stats.total
                : stats[filter];

            return (
              <button
                type="button"
                key={filter}
                className={`history-filter-tab ${
                  activeFilter === filter ? "filter-active" : ""
                }`}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                <span>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="history-results-label">
        Showing {filteredBookings.length} of {bookings.length} bookings
      </p>

      {filteredBookings.length > 0 ? (
        <div className="booking-history-list">
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.reference}
              booking={booking}
              slots={slots}
              expanded={expandedBooking === booking.reference}
              onToggle={() =>
                setExpandedBooking((previous) =>
                  previous === booking.reference
                    ? null
                    : booking.reference
                )
              }
              onCancel={onCancelBooking}
              onReschedule={onRescheduleBooking}
              onComplete={onCompleteBooking}
            />
          ))}
        </div>
      ) : (
        <div className="history-filter-empty">
          <div className="history-empty-icon">
            <History size={24} />
          </div>

          <strong>
            {bookings.length === 0
              ? "No bookings yet"
              : "No matching bookings"}
          </strong>

          <p>
            {bookings.length === 0
              ? "Your confirmed repair appointments will appear here."
              : "Try changing your search or selecting another filter."}
          </p>

          {(searchTerm || activeFilter !== "all") && (
            <button
              type="button"
              className="history-reset-button"
              onClick={resetFilters}
            >
              <RotateCcw size={14} />
              Reset filters
            </button>
          )}
        </div>
      )}

      <p className="history-storage-note">
        <Receipt size={13} />
        Booking records are saved in this browser for demonstration.
      </p>
    </section>
  );
}

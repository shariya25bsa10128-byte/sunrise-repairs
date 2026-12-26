import {
  AlertCircle,
  CalendarClock,
  RefreshCw,
  WifiOff,
  ArrowLeft,
} from "lucide-react";

export default function BookingError({
  type = "slot",
  message,
  onRetry,
  onBack,
}) {
  const isNetworkError = type === "network";

  return (
    <section
      className="booking-error"
      role="alert"
      aria-live="assertive"
    >
      <div className="booking-error-icon">
        {isNetworkError ? (
          <WifiOff size={30} />
        ) : (
          <CalendarClock size={30} />
        )}
      </div>

      <span className="booking-error-eyebrow">
        {isNetworkError ? "CONNECTION ISSUE" : "SLOT UNAVAILABLE"}
      </span>

      <h2>
        {isNetworkError
          ? "We couldn't load your booking details"
          : "This time slot was just taken"}
      </h2>

      <p>
        {message ||
          (isNetworkError
            ? "Something went wrong while loading the available services and appointments."
            : "Another customer has booked this appointment moments before your confirmation. Please choose another available time.")}
      </p>

      {!isNetworkError && (
        <div className="conflict-notice">
          <AlertCircle size={17} />
          <span>
            Don't worry — your name and phone number are still saved.
          </span>
        </div>
      )}

      <div className="booking-error-actions">
        <button
          type="button"
          className="error-primary-button"
          onClick={onRetry}
        >
          <RefreshCw size={17} />
          {isNetworkError ? "Try again" : "Refresh available slots"}
        </button>

        {!isNetworkError && (
          <button
            type="button"
            className="error-secondary-button"
            onClick={onBack}
          >
            <ArrowLeft size={17} />
            Choose another time
          </button>
        )}
      </div>
    </section>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  ClipboardList,
  CalendarDays,
  CalendarCheck,
  Clock3,
  IndianRupee,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  Plus,
  History,
  BadgeCheck,
} from "lucide-react";

import BookingHistory from "../components/BookingHistory";
import ReviewSection from "../components/ReviewSection";

import "../styles/my-bookings-page.css";
import "../styles/my-bookings-dashboard.css";

function getAppointmentDate(booking) {
  if (!booking.date || !booking.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  return new Date(year, month - 1, day, hours, minutes);
}

function formatAppointmentDate(date) {
  if (!date) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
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

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function getCountdown(date, now) {
  const difference = date.getTime() - now;

  if (difference <= 0) return "Starting soon";

  const totalMinutes = Math.floor(difference / 60000);
  const days = Math.floor(totalMinutes / 1440);
  const hours = Math.floor((totalMinutes % 1440) / 60);
  const minutes = totalMinutes % 60;

  if (days > 0) return `${days}d ${hours}h away`;
  if (hours > 0) return `${hours}h ${minutes}m away`;

  return `${minutes} minutes away`;
}

export default function MyBookingsPage({
  bookings = [],
  slots = [],
  reviews = [],
  onSaveReview,
  onDeleteReview,
  onCancelBooking,
  onRescheduleBooking,
  onCompleteBooking,
}) {
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNow(Date.now());
    }, 60000);

    return () => window.clearInterval(interval);
  }, []);

  const dashboardData = useMemo(() => {
    const confirmedBookings = bookings.filter(
      (booking) => booking.status === "confirmed"
    );

    const completedBookings = bookings.filter(
      (booking) => booking.status === "completed"
    );

    const cancelledBookings = bookings.filter(
      (booking) => booking.status === "cancelled"
    );

    const upcomingBookings = confirmedBookings
      .map((booking) => ({
        ...booking,
        appointmentDate: getAppointmentDate(booking),
      }))
      .filter(
        (booking) =>
          booking.appointmentDate &&
          booking.appointmentDate.getTime() >= now
      )
      .sort(
        (a, b) =>
          a.appointmentDate.getTime() -
          b.appointmentDate.getTime()
      );

    const recentBookings = [...bookings]
      .sort((a, b) => {
        const dateA = new Date(a.createdAt || 0).getTime();
        const dateB = new Date(b.createdAt || 0).getTime();

        return dateB - dateA;
      })
      .slice(0, 3);

    const confirmedValue = confirmedBookings.reduce(
      (total, booking) => total + (Number(booking.total) || 0),
      0
    );

    return {
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      upcomingBookings,
      recentBookings,
      confirmedValue,
    };
  }, [bookings, now]);

  const nextAppointment = dashboardData.upcomingBookings[0];

  return (
    <main className="container my-bookings-page">
      <section className="my-bookings-heading">
        <div className="my-bookings-icon">
          <ClipboardList size={28} />
        </div>

        <span className="home-section-eyebrow">
          YOUR APPOINTMENTS
        </span>

        <h1>My Bookings</h1>

        <p>
          Your personal dashboard for appointments, booking
          activity and service history.
        </p>

        <div className="my-bookings-count">
          <CalendarDays size={16} />
          {bookings.length}{" "}
          {bookings.length === 1 ? "booking" : "bookings"} saved
        </div>
      </section>

      <section className="booking-dashboard-stats">
        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon dashboard-stat-blue">
            <ClipboardList size={21} />
          </div>

          <div>
            <span>Total bookings</span>
            <strong>{bookings.length}</strong>
            <small>All appointments</small>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon dashboard-stat-green">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <span>Confirmed</span>
            <strong>{dashboardData.confirmedBookings.length}</strong>
            <small>Active appointments</small>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon dashboard-stat-green">
            <BadgeCheck size={21} />
          </div>

          <div>
            <span>Completed</span>
            <strong>{dashboardData.completedBookings.length}</strong>
            <small>Finished appointments</small>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon dashboard-stat-orange">
            <IndianRupee size={21} />
          </div>

          <div>
            <span>Confirmed value</span>
            <strong>
              {formatCurrency(dashboardData.confirmedValue)}
            </strong>
            <small>Estimated active charges</small>
          </div>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-icon dashboard-stat-red">
            <XCircle size={21} />
          </div>

          <div>
            <span>Cancelled</span>
            <strong>{dashboardData.cancelledBookings.length}</strong>
            <small>Cancelled records</small>
          </div>
        </article>
      </section>

      <section className="dashboard-upcoming-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="home-section-eyebrow">
              YOUR NEXT VISIT
            </span>
            <h2>Upcoming appointment</h2>
          </div>

          <CalendarCheck size={23} />
        </div>

        {nextAppointment ? (
          <article className="dashboard-next-card">
            <div className="dashboard-next-main">
              <div className="dashboard-next-icon">
                <CalendarDays size={25} />
              </div>

              <div className="dashboard-next-info">
                <span className="dashboard-next-label">
                  NEXT CONFIRMED APPOINTMENT
                </span>

                <h3>{nextAppointment.serviceName}</h3>

                <p>
                  {formatAppointmentDate(
                    nextAppointment.appointmentDate
                  )}
                </p>

                <p className="dashboard-next-time">
                  <Clock3 size={15} />
                  {formatAppointmentTime(
                    nextAppointment.appointmentDate
                  )}
                </p>
              </div>
            </div>

            <div className="dashboard-countdown">
              <Sparkles size={17} />
              <strong>
                {getCountdown(nextAppointment.appointmentDate, now)}
              </strong>
            </div>

            <div className="dashboard-next-footer">
              <span>
                Reference: {nextAppointment.reference}
              </span>

              <strong>
                {formatCurrency(nextAppointment.total)}
              </strong>
            </div>
          </article>
        ) : (
          <div className="dashboard-no-upcoming">
            <div className="dashboard-no-upcoming-icon">
              <CalendarCheck size={27} />
            </div>

            <div>
              <strong>No upcoming appointments</strong>
              <p>
                Your next confirmed appointment will appear here.
              </p>
            </div>

            <Link
              to="/booking"
              className="dashboard-small-book-button"
            >
              Book now <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      <section className="dashboard-activity-section">
        <div className="dashboard-section-heading">
          <div>
            <span className="home-section-eyebrow">
              YOUR BOOKING JOURNEY
            </span>
            <h2>Recent activity</h2>
          </div>

          <History size={23} />
        </div>

        {dashboardData.recentBookings.length > 0 ? (
          <div className="dashboard-activity-list">
            {dashboardData.recentBookings.map((booking) => {
              const isCancelled = booking.status === "cancelled";
              const isCompleted = booking.status === "completed";

              const activityStatus = isCancelled
                ? "Cancelled"
                : isCompleted
                ? "Completed"
                : "Confirmed";

              return (
                <article
                  className="dashboard-activity-item"
                  key={booking.reference}
                >
                  <div
                    className={`dashboard-activity-icon ${
                      isCancelled
                        ? "activity-cancelled"
                        : isCompleted
                        ? "activity-completed"
                        : "activity-confirmed"
                    }`}
                  >
                    {isCancelled ? (
                      <XCircle size={19} />
                    ) : isCompleted ? (
                      <BadgeCheck size={19} />
                    ) : (
                      <CheckCircle2 size={19} />
                    )}
                  </div>

                  <div className="dashboard-activity-info">
                    <strong>{booking.serviceName}</strong>
                    <span>{booking.reference}</span>

                    <small>
                      {booking.completedAt
                        ? `Completed ${new Date(
                            booking.completedAt
                          ).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}`
                        : booking.rescheduledAt
                        ? "Appointment rescheduled"
                        : booking.createdAt
                        ? new Date(booking.createdAt).toLocaleDateString(
                            "en-IN",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : formatAppointmentDate(
                            getAppointmentDate(booking)
                          )}
                    </small>
                  </div>

                  <div className="dashboard-activity-right">
                    <strong>
                      {formatCurrency(Number(booking.total) || 0)}
                    </strong>

                    <span
                      className={`dashboard-activity-status ${
                        isCancelled
                          ? "activity-status-cancelled"
                          : isCompleted
                          ? "activity-status-completed"
                          : ""
                      }`}
                    >
                      {activityStatus}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="dashboard-activity-empty">
            <History size={24} />
            <strong>No recent activity</strong>
            <p>Your booking activity will appear here.</p>
          </div>
        )}
      </section>

      <ReviewSection
        bookings={bookings}
        reviews={reviews}
        onSaveReview={onSaveReview}
        onDeleteReview={onDeleteReview}
      />

      <section className="dashboard-book-again">
        <div>
          <span>NEED ANOTHER REPAIR?</span>
          <h2>We're ready when you need us.</h2>
          <p>
            Choose another appliance and schedule your next
            appointment in a few simple steps.
          </p>
        </div>

        <Link to="/booking" className="dashboard-book-button">
          <Plus size={18} />
          Book Another Service
          <ArrowRight size={17} />
        </Link>
      </section>

      <p className="dashboard-value-note">
        <IndianRupee size={14} />
        Confirmed booking value represents estimated charges,
        not payments collected. This demo does not process payments.
      </p>

      <BookingHistory
        bookings={bookings}
        slots={slots}
        onCancelBooking={onCancelBooking}
        onRescheduleBooking={onRescheduleBooking}
        onCompleteBooking={onCompleteBooking}
      />
    </main>
  );
}

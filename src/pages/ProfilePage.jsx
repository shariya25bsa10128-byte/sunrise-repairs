
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  UserRound,
  Pencil,
  Save,
  X,
  Phone,
  ClipboardList,
  CalendarCheck,
  IndianRupee,
  Bell,
  CalendarDays,
  Clock3,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import "../styles/customer-profile.css";

function getAppointmentDate(booking) {
  if (!booking?.date || !booking?.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  return new Date(year, month - 1, day, hours, minutes);
}

function formatDate(date) {
  if (!date) return "Date unavailable";

  return date.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(date) {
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

function getInitials(name) {
  if (!name?.trim()) return "SR";

  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

export default function ProfilePage({
  profile = {},
  bookings = [],
  notifications = [],
  onSaveProfile,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name || "");
  const [phone, setPhone] = useState(profile.phone || "");
  const [errors, setErrors] = useState({});
  const [saveMessage, setSaveMessage] = useState("");

  useEffect(() => {
    setName(profile.name || "");
    setPhone(profile.phone || "");
  }, [profile.name, profile.phone]);

  const dashboard = useMemo(() => {
    const confirmed = bookings.filter(
      (booking) => booking.status !== "cancelled"
    );

    const cancelled = bookings.filter(
      (booking) => booking.status === "cancelled"
    );

    const confirmedValue = confirmed.reduce(
      (total, booking) => total + (Number(booking.total) || 0),
      0
    );

    const upcoming = confirmed
      .map((booking) => ({
        ...booking,
        appointmentDate: getAppointmentDate(booking),
      }))
      .filter(
        (booking) =>
          booking.appointmentDate &&
          booking.appointmentDate.getTime() >= Date.now()
      )
      .sort(
        (a, b) =>
          a.appointmentDate.getTime() -
          b.appointmentDate.getTime()
      );

    const unreadNotifications = notifications.filter(
      (notification) => !notification.read
    ).length;

    return {
      total: bookings.length,
      confirmed: confirmed.length,
      cancelled: cancelled.length,
      confirmedValue,
      upcoming: upcoming[0] || null,
      unreadNotifications,
    };
  }, [bookings, notifications]);

  const handlePhoneChange = (value) => {
    setPhone(value.replace(/\D/g, "").slice(0, 10));

    setErrors((previous) => ({
      ...previous,
      phone: "",
    }));

    setSaveMessage("");
  };

  const handleNameChange = (value) => {
    setName(value);

    setErrors((previous) => ({
      ...previous,
      name: "",
    }));

    setSaveMessage("");
  };

  const handleCancelEdit = () => {
    setName(profile.name || "");
    setPhone(profile.phone || "");
    setErrors({});
    setSaveMessage("");
    setIsEditing(false);
  };

  const handleSave = (event) => {
    event.preventDefault();

    const nextErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter a name with at least 2 characters.";
    }

    if (!/^[6-9]\d{9}$/.test(phone)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSaveProfile?.({
      name: name.trim(),
      phone,
    });

    setIsEditing(false);
    setSaveMessage("Your profile has been saved successfully.");
  };

  const initials = getInitials(profile.name);

  return (
    <main className="container customer-profile-page">
      <section className="customer-profile-hero">
        <div className="customer-profile-hero-copy">
          <span className="customer-profile-eyebrow">
            YOUR PERSONAL SPACE
          </span>

          <h1>
            Welcome{profile.name ? `, ${profile.name.split(" ")[0]}` : "!"}
          </h1>

          <p>
            Manage your personal details, keep track of your
            appointments and stay connected with Sunrise Repairs.
          </p>
        </div>

        <div className="customer-profile-hero-icon">
          <UserRound size={43} />
          <Sparkles size={19} />
        </div>
      </section>

      <section className="customer-profile-main-grid">
        <article className="customer-profile-card">
          <div className="customer-profile-card-heading">
            <div>
              <span className="customer-profile-eyebrow">
                PERSONAL INFORMATION
              </span>
              <h2>My Profile</h2>
            </div>

            {!isEditing && (
              <button
                type="button"
                className="customer-profile-edit-button"
                onClick={() => {
                  setSaveMessage("");
                  setIsEditing(true);
                }}
              >
                <Pencil size={15} />
                Edit
              </button>
            )}
          </div>

          <div className="customer-profile-identity">
            <div className="customer-profile-avatar">
              {initials}
            </div>

            <div>
              <h3>{profile.name || "Your name"}</h3>
              <span>
                <ShieldCheck size={14} />
                Sunrise Repairs customer
              </span>
            </div>
          </div>

          {saveMessage && (
            <div className="customer-profile-success" role="status">
              <CheckCircle2 size={17} />
              {saveMessage}
            </div>
          )}

          {isEditing ? (
            <form
              className="customer-profile-form"
              onSubmit={handleSave}
              noValidate
            >
              <label htmlFor="profile-name">Full name</label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(event) =>
                  handleNameChange(event.target.value)
                }
                placeholder="Enter your full name"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "profile-name-error" : undefined
                }
              />

              {errors.name && (
                <span
                  className="customer-profile-field-error"
                  id="profile-name-error"
                >
                  {errors.name}
                </span>
              )}

              <label htmlFor="profile-phone">Mobile number</label>
              <input
                id="profile-phone"
                type="tel"
                inputMode="numeric"
                value={phone}
                onChange={(event) =>
                  handlePhoneChange(event.target.value)
                }
                placeholder="10-digit mobile number"
                autoComplete="tel"
                maxLength={10}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? "profile-phone-error" : undefined
                }
              />

              {errors.phone && (
                <span
                  className="customer-profile-field-error"
                  id="profile-phone-error"
                >
                  {errors.phone}
                </span>
              )}

              <div className="customer-profile-form-actions">
                <button
                  type="submit"
                  className="customer-profile-save-button"
                >
                  <Save size={16} />
                  Save Changes
                </button>

                <button
                  type="button"
                  className="customer-profile-cancel-button"
                  onClick={handleCancelEdit}
                >
                  <X size={16} />
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="customer-profile-details">
              <div className="customer-profile-detail-row">
                <span>
                  <UserRound size={17} />
                  Full name
                </span>
                <strong>{profile.name || "Not added yet"}</strong>
              </div>

              <div className="customer-profile-detail-row">
                <span>
                  <Phone size={17} />
                  Mobile number
                </span>
                <strong>{profile.phone || "Not added yet"}</strong>
              </div>
            </div>
          )}

          <p className="customer-profile-privacy-note">
            <ShieldCheck size={15} />
            Your profile details are saved in this browser.
          </p>
        </article>

        <aside className="customer-profile-overview">
          <div className="customer-profile-overview-heading">
            <span className="customer-profile-eyebrow">
              ACCOUNT OVERVIEW
            </span>
            <h2>Your activity</h2>
          </div>

          <div className="customer-profile-stat">
            <span className="profile-stat-icon profile-stat-blue">
              <ClipboardList size={19} />
            </span>
            <div>
              <strong>{dashboard.total}</strong>
              <span>Total bookings</span>
            </div>
          </div>

          <div className="customer-profile-stat">
            <span className="profile-stat-icon profile-stat-green">
              <CalendarCheck size={19} />
            </span>
            <div>
              <strong>{dashboard.confirmed}</strong>
              <span>Confirmed bookings</span>
            </div>
          </div>

          <div className="customer-profile-stat">
            <span className="profile-stat-icon profile-stat-orange">
              <IndianRupee size={19} />
            </span>
            <div>
              <strong>{formatCurrency(dashboard.confirmedValue)}</strong>
              <span>Estimated booking value</span>
            </div>
          </div>

          <div className="customer-profile-stat">
            <span className="profile-stat-icon profile-stat-purple">
              <Bell size={19} />
            </span>
            <div>
              <strong>{dashboard.unreadNotifications}</strong>
              <span>Unread notifications</span>
            </div>
          </div>

          <p className="customer-profile-overview-note">
            {dashboard.cancelled} cancelled{" "}
            {dashboard.cancelled === 1 ? "booking" : "bookings"} in your
            history.
          </p>
        </aside>
      </section>

      <section className="customer-profile-upcoming">
        <div className="customer-profile-section-heading">
          <div>
            <span className="customer-profile-eyebrow">
              LOOKING AHEAD
            </span>
            <h2>Next appointment</h2>
          </div>

          <CalendarCheck size={23} />
        </div>

        {dashboard.upcoming ? (
          <article className="customer-profile-appointment-card">
            <div className="customer-profile-appointment-icon">
              <CalendarDays size={25} />
            </div>

            <div className="customer-profile-appointment-info">
              <h3>{dashboard.upcoming.serviceName}</h3>

              <p>{formatDate(dashboard.upcoming.appointmentDate)}</p>

              <span>
                <Clock3 size={15} />
                {formatTime(dashboard.upcoming.appointmentDate)}
              </span>

              <small>
                Reference: {dashboard.upcoming.reference}
              </small>
            </div>

            <span className="customer-profile-confirmed-label">
              <CheckCircle2 size={14} />
              Confirmed
            </span>
          </article>
        ) : (
          <div className="customer-profile-empty-appointment">
            <CalendarDays size={25} />
            <div>
              <strong>No upcoming appointment</strong>
              <p>Book a service whenever you need a helping hand.</p>
            </div>
            <Link to="/booking">
              Book now <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </section>

      <section className="customer-profile-quick-actions">
        <div className="customer-profile-section-heading">
          <div>
            <span className="customer-profile-eyebrow">
              SHORTCUTS
            </span>
            <h2>Quick actions</h2>
          </div>
        </div>

        <div className="customer-profile-action-grid">
          <Link
            to="/my-bookings"
            className="customer-profile-action-card"
          >
            <span className="profile-action-icon profile-action-blue">
              <ClipboardList size={22} />
            </span>
            <strong>My Bookings</strong>
            <span>View and manage appointments</span>
            <ArrowRight size={17} className="profile-action-arrow" />
          </Link>

          <Link
            to="/booking"
            className="customer-profile-action-card"
          >
            <span className="profile-action-icon profile-action-orange">
              <CalendarDays size={22} />
            </span>
            <strong>Book a Service</strong>
            <span>Schedule your next repair</span>
            <ArrowRight size={17} className="profile-action-arrow" />
          </Link>
        </div>
      </section>

      <p className="customer-profile-demo-note">
        <IndianRupee size={14} />
        Booking values are estimates. This demo does not collect
        payments or provide account authentication.
      </p>
    </main>
  );
}

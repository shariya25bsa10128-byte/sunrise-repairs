
import { useEffect, useMemo, useState } from "react";

import {
  LayoutDashboard,
  CalendarDays,
  IndianRupee,
  CheckCircle2,
  Clock3,
  XCircle,
  TrendingUp,
  Wrench,
  Users,
  Search,
  ArrowUpRight,
  ClipboardList,
  Activity,
  Download,
  Eye,
  X,
  Phone,
  UserRound,
  Hash,
  Clock,
  FileText,
  Ban,
  CircleCheck,
} from "lucide-react";

import "../styles/admin-dashboard.css";

function getServiceName(booking) {
  return (
    booking.serviceName ||
    booking.service?.name ||
    booking.service ||
    "Other service"
  );
}

function getBookingTotal(booking) {
  const value =
    booking.total ??
    booking.totalAmount ??
    booking.estimatedTotal;

  const total = Number(value);

  return Number.isFinite(total) ? total : 0;
}

function formatCurrency(value) {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
}

function formatDate(value) {
  if (!value) return "Date unavailable";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatCard({ icon: Icon, label, value, description, tone }) {
  return (
    <article className={`admin-stat-card ${tone}`}>
      <div className="admin-stat-top">
        <span>{label}</span>
        <div className="admin-stat-icon">
          <Icon size={19} />
        </div>
      </div>

      <strong className="admin-stat-value">{value}</strong>
      <p>{description}</p>
    </article>
  );
}

function getStatusClass(status) {
  if (status === "completed") return "completed";
  if (status === "cancelled") return "cancelled";

  return "confirmed";
}

function escapeCsvCell(value) {
  const text = String(value ?? "");

  const safeText = /^[\s]*[=+\-@]/.test(text)
    ? `'${text}`
    : text;

  return `"${safeText.replace(/"/g, '""')}"`;
}

function exportBookingsToCsv(bookings) {
  const headers = [
    "Customer Name",
    "Phone",
    "Booking Reference",
    "Service",
    "Appointment Date",
    "Appointment Time",
    "Status",
    "Estimated Amount (INR)",
  ];

  const rows = bookings.map((booking) => [
    booking.customerName || booking.name || "Customer",
    booking.phone || "Not provided",
    booking.reference || booking.id || "Not available",
    getServiceName(booking),
    booking.date || "Not available",
    booking.time || "Not available",
    booking.status || "confirmed",
    getBookingTotal(booking),
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCsvCell).join(","))
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const today = new Date().toISOString().slice(0, 10);

  link.href = url;
  link.download = `sunrise-repairs-bookings-${today}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function DetailItem({ icon: Icon, label, value }) {
  return (
    <div className="admin-detail-item">
      <div className="admin-detail-icon">
        <Icon size={17} />
      </div>

      <div>
        <span>{label}</span>
        <strong>{value || "Not available"}</strong>
      </div>
    </div>
  );
}

function BookingDetailsModal({
  booking,
  onClose,
  onUpdateStatus,
}) {
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!booking) return null;

  const status = booking.status || "confirmed";
  const canManage = status === "confirmed";

  const customerName =
    booking.customerName || booking.name || "Customer";

  const reference =
    booking.reference || booking.id || "Not available";

  const handleStatusChange = (newStatus) => {
    const action =
      newStatus === "completed" ? "complete" : "cancel";

    const confirmed = window.confirm(
      newStatus === "completed"
        ? `Mark booking ${reference} as completed?`
        : `Are you sure you want to cancel booking ${reference}?`
    );

    if (!confirmed) return;

    const success = onUpdateStatus?.(reference, newStatus);

    if (success) {
      onClose();
      return;
    }

    setActionMessage(
      action === "complete"
        ? "This booking cannot be completed yet. Check its appointment date and current status."
        : "Unable to cancel this booking. Please refresh and try again."
    );
  };

  return (
    <div
      className="admin-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        className="admin-booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
      >
        <div className="admin-modal-header">
          <div>
            <span className="admin-modal-eyebrow">
              BOOKING MANAGEMENT
            </span>

            <h2 id="admin-modal-title">Booking details</h2>

            <p>Review appointment information and manage status.</p>
          </div>

          <button
            type="button"
            className="admin-modal-close"
            onClick={onClose}
            aria-label="Close booking details"
          >
            <X size={21} />
          </button>
        </div>

        <div className="admin-modal-reference">
          <div>
            <Hash size={17} />
            <span>{reference}</span>
          </div>

          <span
            className={`admin-booking-status ${getStatusClass(status)}`}
          >
            {status}
          </span>
        </div>

        <div className="admin-modal-section">
          <h3>
            <UserRound size={17} />
            Customer information
          </h3>

          <div className="admin-detail-grid">
            <DetailItem
              icon={Users}
              label="Customer name"
              value={customerName}
            />

            <DetailItem
              icon={Phone}
              label="Phone number"
              value={booking.phone}
            />
          </div>
        </div>

        <div className="admin-modal-section">
          <h3>
            <CalendarDays size={17} />
            Appointment information
          </h3>

          <div className="admin-detail-grid">
            <DetailItem
              icon={Wrench}
              label="Selected service"
              value={getServiceName(booking)}
            />

            <DetailItem
              icon={CalendarDays}
              label="Appointment date"
              value={formatDate(booking.date)}
            />

            <DetailItem
              icon={Clock}
              label="Appointment time"
              value={booking.time}
            />

            <DetailItem
              icon={FileText}
              label="Booking created"
              value={formatDate(booking.createdAt)}
            />
          </div>
        </div>

        <div className="admin-modal-section">
          <h3>
            <IndianRupee size={17} />
            Estimated charges
          </h3>

          <div className="admin-charge-list">
            <div>
              <span>Service charge</span>
              <strong>
                {formatCurrency(
                  booking.servicePrice ??
                    getBookingTotal(booking)
                )}
              </strong>
            </div>

            {booking.visitFee !== undefined && (
              <div>
                <span>Visit fee</span>
                <strong>
                  {formatCurrency(booking.visitFee)}
                </strong>
              </div>
            )}

            <div className="admin-charge-total">
              <span>Estimated total</span>
              <strong>
                {formatCurrency(getBookingTotal(booking))}
              </strong>
            </div>
          </div>
        </div>

        {booking.cancelledAt && (
          <div className="admin-modal-note">
            Cancelled on: {formatDate(booking.cancelledAt)}
          </div>
        )}

        {booking.completedAt && (
          <div className="admin-modal-note">
            Completed on: {formatDate(booking.completedAt)}
          </div>
        )}

        {actionMessage && (
          <p className="admin-action-message" role="alert">
            {actionMessage}
          </p>
        )}

        <div className="admin-modal-actions">
          {canManage ? (
            <>
              <button
                type="button"
                className="admin-complete-button"
                onClick={() => handleStatusChange("completed")}
              >
                <CircleCheck size={17} />
                Mark completed
              </button>

              <button
                type="button"
                className="admin-cancel-button"
                onClick={() => handleStatusChange("cancelled")}
              >
                <Ban size={17} />
                Cancel booking
              </button>
            </>
          ) : (
            <p className="admin-readonly-message">
              <CheckCircle2 size={17} />
              This booking is {status} and cannot be changed.
            </p>
          )}

          <button
            type="button"
            className="admin-modal-done"
            onClick={onClose}
          >
            Close details
          </button>
        </div>

        <p className="admin-modal-disclaimer">
          Charges are estimates from saved booking information,
          not verified payments.
        </p>
      </section>
    </div>
  );
}

export default function AdminDashboard({
  bookings = [],
  onUpdateBookingStatus,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedReference, setSelectedReference] = useState(null);

  const selectedBooking = useMemo(
    () =>
      bookings.find(
        (booking) =>
          (booking.reference || booking.id) === selectedReference
      ) || null,
    [bookings, selectedReference]
  );

  const closeDetails = () => {
    setSelectedReference(null);
  };

  const stats = useMemo(() => {
    const activeBookings = bookings.filter(
      (booking) => booking.status !== "cancelled"
    );

    const completed = bookings.filter(
      (booking) => booking.status === "completed"
    );

    const cancelled = bookings.filter(
      (booking) => booking.status === "cancelled"
    );

    const pending = bookings.filter(
      (booking) =>
        booking.status !== "completed" &&
        booking.status !== "cancelled"
    );

    const estimatedRevenue = activeBookings.reduce(
      (total, booking) => total + getBookingTotal(booking),
      0
    );

    const completedRevenue = completed.reduce(
      (total, booking) => total + getBookingTotal(booking),
      0
    );

    return {
      total: bookings.length,
      completed: completed.length,
      cancelled: cancelled.length,
      pending: pending.length,
      estimatedRevenue,
      completedRevenue,
    };
  }, [bookings]);

  const serviceStats = useMemo(() => {
    const counts = {};

    bookings
      .filter((booking) => booking.status !== "cancelled")
      .forEach((booking) => {
        const service = getServiceName(booking);

        counts[service] = (counts[service] || 0) + 1;
      });

    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return [...bookings]
      .filter((booking) => {
        const matchesStatus =
          statusFilter === "all" ||
          booking.status === statusFilter;

        const searchableText = [
          booking.customerName,
          booking.name,
          booking.phone,
          booking.reference,
          booking.id,
          getServiceName(booking),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return (
          matchesStatus &&
          searchableText.includes(normalizedSearch)
        );
      })
      .sort((a, b) => {
        const dateA = new Date(
          a.createdAt || a.date || 0
        ).getTime();

        const dateB = new Date(
          b.createdAt || b.date || 0
        ).getTime();

        return dateB - dateA;
      });
  }, [bookings, searchTerm, statusFilter]);

  const maxServiceCount = Math.max(
    ...serviceStats.map((service) => service.count),
    1
  );

  return (
    <main className="admin-dashboard-page">
      <section className="admin-dashboard-hero">
        <div>
          <div className="admin-eyebrow">
            <LayoutDashboard size={15} />
            BUSINESS OVERVIEW
          </div>

          <h1>Admin dashboard</h1>

          <p>
            Monitor bookings, service activity and estimated
            business performance.
          </p>
        </div>

        <div className="admin-hero-date">
          <CalendarDays size={17} />
          {new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </div>
      </section>

      <section className="admin-stats-grid">
        <StatCard
          icon={ClipboardList}
          label="Total bookings"
          value={stats.total}
          description="All recorded appointments"
          tone="blue"
        />

        <StatCard
          icon={CheckCircle2}
          label="Completed"
          value={stats.completed}
          description="Successfully completed"
          tone="green"
        />

        <StatCard
          icon={Clock3}
          label="Pending bookings"
          value={stats.pending}
          description="Awaiting completion"
          tone="orange"
        />

        <StatCard
          icon={IndianRupee}
          label="Estimated revenue"
          value={formatCurrency(stats.estimatedRevenue)}
          description="Non-cancelled booking estimates"
          tone="purple"
        />
      </section>

      <section className="admin-secondary-stats">
        <div className="admin-secondary-card">
          <div className="admin-secondary-icon green">
            <TrendingUp size={19} />
          </div>

          <div>
            <span>Completed booking estimates</span>
            <strong>{formatCurrency(stats.completedRevenue)}</strong>
          </div>
        </div>

        <div className="admin-secondary-card">
          <div className="admin-secondary-icon red">
            <XCircle size={19} />
          </div>

          <div>
            <span>Cancelled bookings</span>
            <strong>{stats.cancelled}</strong>
          </div>
        </div>

        <div className="admin-secondary-card">
          <div className="admin-secondary-icon blue">
            <Users size={19} />
          </div>

          <div>
            <span>Customer appointments</span>
            <strong>{stats.total}</strong>
          </div>
        </div>
      </section>

      <section className="admin-dashboard-content">
        <article className="admin-panel admin-services-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Popular services</h2>
              <p>Bookings by appliance category</p>
            </div>

            <Wrench size={20} />
          </div>

          {serviceStats.length === 0 ? (
            <div className="admin-empty-state">
              <Activity size={27} />
              <strong>No service activity yet</strong>
              <span>Service statistics will appear here.</span>
            </div>
          ) : (
            <div className="admin-service-list">
              {serviceStats.map((service) => (
                <div
                  className="admin-service-item"
                  key={service.name}
                >
                  <div className="admin-service-info">
                    <strong>{service.name}</strong>
                    <span>
                      {service.count}{" "}
                      {service.count === 1 ? "booking" : "bookings"}
                    </span>
                  </div>

                  <div className="admin-service-track">
                    <div
                      className="admin-service-fill"
                      style={{
                        width: `${
                          (service.count / maxServiceCount) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </article>

        <article className="admin-panel admin-activity-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Booking overview</h2>
              <p>Current appointment distribution</p>
            </div>

            <Activity size={20} />
          </div>

          <div className="admin-overview-list">
            <div>
              <span className="admin-overview-dot blue" />
              <span>Pending</span>
              <strong>{stats.pending}</strong>
            </div>

            <div>
              <span className="admin-overview-dot green" />
              <span>Completed</span>
              <strong>{stats.completed}</strong>
            </div>

            <div>
              <span className="admin-overview-dot red" />
              <span>Cancelled</span>
              <strong>{stats.cancelled}</strong>
            </div>
          </div>

          <div className="admin-overview-total">
            <span>Total recorded bookings</span>
            <strong>{stats.total}</strong>
          </div>
        </article>
      </section>

      <section className="admin-panel admin-recent-bookings">
        <div className="admin-panel-heading admin-bookings-heading">
          <div>
            <h2>Booking management</h2>
            <p>Inspect and manage customer appointments</p>
          </div>

          <span className="admin-booking-count">
            {filteredBookings.length} records
          </span>
        </div>

        <div className="admin-booking-controls">
          <div className="admin-search-box">
            <Search size={17} />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search customer, service or reference..."
              aria-label="Search bookings"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            aria-label="Filter bookings by status"
          >
            <option value="all">All statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>

          <button
            type="button"
            className="admin-export-button"
            onClick={() => exportBookingsToCsv(filteredBookings)}
            disabled={filteredBookings.length === 0}
          >
            <Download size={17} />
            Export CSV
          </button>
        </div>

        {filteredBookings.length === 0 ? (
          <div className="admin-empty-state">
            <ClipboardList size={28} />
            <strong>No matching bookings</strong>
            <span>
              Try changing your search or filter.
            </span>
          </div>
        ) : (
          <div className="admin-booking-list">
            {filteredBookings.map((booking, index) => {
              const customerName =
                booking.customerName ||
                booking.name ||
                "Customer";

              const reference =
                booking.reference ||
                booking.id ||
                `Booking ${index + 1}`;

              return (
                <article
                  className="admin-booking-row"
                  key={reference}
                >
                  <div className="admin-booking-main">
                    <div className="admin-booking-avatar">
                      {customerName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <strong>{customerName}</strong>
                      <span>{getServiceName(booking)}</span>
                      <small>{reference}</small>
                    </div>
                  </div>

                  <div className="admin-booking-date">
                    <CalendarDays size={14} />
                    {formatDate(booking.date)}
                  </div>

                  <div className="admin-booking-amount">
                    {formatCurrency(getBookingTotal(booking))}
                  </div>

                  <span
                    className={`admin-booking-status ${getStatusClass(
                      booking.status
                    )}`}
                  >
                    {booking.status || "confirmed"}
                  </span>

                  <button
                    type="button"
                    className="admin-view-booking-button"
                    onClick={() => setSelectedReference(reference)}
                    aria-label={`View booking ${reference}`}
                  >
                    <Eye size={16} />
                    View details
                    <ArrowUpRight size={15} />
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <p className="admin-dashboard-disclaimer">
          Revenue figures are estimates calculated from saved
          booking amounts. They do not represent verified
          payments or accounting records.
        </p>
      </section>

      {selectedBooking && (
        <BookingDetailsModal
          booking={selectedBooking}
          onClose={closeDetails}
          onUpdateStatus={onUpdateBookingStatus}
        />
      )}
    </main>
  );
}

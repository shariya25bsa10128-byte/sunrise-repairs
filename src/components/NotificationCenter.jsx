
import { useState } from "react";

import {
  Bell,
  CheckCheck,
  Check,
  X,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Clock3,
  BellRing,
  Trash2,
} from "lucide-react";

import "../styles/notification-center.css";

function formatNotificationTime(dateString) {
  if (!dateString) return "";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getNotificationIcon(type) {
  if (type === "confirmed") return CheckCircle2;
  if (type === "cancelled") return XCircle;
  if (type === "reminder") return BellRing;

  return CalendarDays;
}

export default function NotificationCenter({
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onClearAll,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      onMarkRead(notification.id);
    }
  };

  return (
    <div className="notification-center">
      <button
        type="button"
        className={`notification-bell ${
          isOpen ? "notification-bell-active" : ""
        }`}
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
        aria-controls="notification-panel"
      >
        <Bell size={21} />

        {unreadCount > 0 && (
          <span className="notification-unread-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <button
            type="button"
            className="notification-backdrop"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
          />

          <section
            className="notification-panel"
            id="notification-panel"
            aria-label="Notifications"
          >
            <div className="notification-panel-header">
              <div>
                <h2>Notifications</h2>
                <p>
                  {unreadCount > 0
                    ? `${unreadCount} unread notification${
                        unreadCount === 1 ? "" : "s"
                      }`
                    : "You're all caught up"}
                </p>
              </div>

              <button
                type="button"
                className="notification-close-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close notification panel"
              >
                <X size={19} />
              </button>
            </div>

            {notifications.length > 0 && (
              <div className="notification-panel-actions">
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  disabled={unreadCount === 0}
                >
                  <CheckCheck size={15} />
                  Mark all read
                </button>

                <button
                  type="button"
                  onClick={onClearAll}
                >
                  <Trash2 size={15} />
                  Clear all
                </button>
              </div>
            )}

            {notifications.length === 0 ? (
              <div className="notification-empty">
                <div className="notification-empty-icon">
                  <Bell size={26} />
                </div>

                <strong>No notifications yet</strong>

                <p>
                  Booking confirmations and appointment reminders
                  will appear here.
                </p>
              </div>
            ) : (
              <div className="notification-list">
                {notifications.map((notification) => {
                  const Icon = getNotificationIcon(notification.type);

                  return (
                    <article
                      className={`notification-item ${
                        notification.read ? "" : "notification-unread"
                      }`}
                      key={notification.id}
                    >
                      <button
                        type="button"
                        className="notification-item-content"
                        onClick={() =>
                          handleNotificationClick(notification)
                        }
                      >
                        <div
                          className={`notification-item-icon notification-icon-${notification.type}`}
                        >
                          <Icon size={19} />
                        </div>

                        <div className="notification-item-copy">
                          <strong>{notification.title}</strong>

                          <p>{notification.message}</p>

                          <span>
                            <Clock3 size={12} />
                            {formatNotificationTime(
                              notification.createdAt
                            )}
                          </span>
                        </div>

                        {!notification.read && (
                          <span
                            className="notification-unread-dot"
                            aria-label="Unread"
                          />
                        )}
                      </button>

                      {!notification.read && (
                        <button
                          type="button"
                          className="notification-mark-read"
                          onClick={() => onMarkRead(notification.id)}
                          aria-label="Mark notification as read"
                          title="Mark as read"
                        >
                          <Check size={15} />
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            <div className="notification-panel-footer">
              <span>
                <Bell size={13} />
                Sunrise Repairs updates
              </span>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

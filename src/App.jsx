
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import "./App.css";
import "./styles/slot-availability.css";
import "./styles/booking-history.css";
import "./styles/mobile-refinements.css";
import "./styles/navigation.css";

import Header from "./components/Header";
import BookingSuccess from "./components/BookingSuccess";
import NotificationCenter from "./components/NotificationCenter";

import HomePage from "./pages/HomePage";
import BookingPage from "./pages/BookingPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import ProfilePage from "./pages/ProfilePage";
import AdminDashboard from "./pages/AdminDashboard";
import NotFoundPage from "./pages/NotFoundPage";

import useBookingData from "./hooks/useBookingData";
import { validateCustomerDetails } from "./utils/validation";
import {
  validateSlotBeforeConfirmation,
} from "./services/bookingService";

const SIMULATED_CONFLICT_SLOT = "2027-01-04T11:00";

const BOOKING_STORAGE_KEY = "sunrise-repairs-booking-history";
const NOTIFICATION_STORAGE_KEY = "sunrise-repairs-notifications";
const PROFILE_STORAGE_KEY = "sunrise-repairs-customer-profile";
const REVIEW_STORAGE_KEY = "sunrise-repairs-customer-reviews";

const IS_DEVELOPMENT = import.meta.env.DEV;

function getAppointmentTimestamp(booking) {
  if (!booking?.date || !booking?.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  const appointmentDate = new Date(
    year,
    month - 1,
    day,
    hours,
    minutes
  );

  const timestamp = appointmentDate.getTime();

  return Number.isNaN(timestamp) ? null : timestamp;
}

function isAppointmentPast(booking) {
  const timestamp = getAppointmentTimestamp(booking);

  return timestamp !== null && timestamp < Date.now();
}

function getSavedBookings() {
  try {
    const savedBookings = localStorage.getItem(BOOKING_STORAGE_KEY);

    if (!savedBookings) return [];

    const parsedBookings = JSON.parse(savedBookings);

    if (!Array.isArray(parsedBookings)) return [];

    return parsedBookings.map((booking) => ({
      ...booking,
      status: booking.status || "confirmed",
    }));
  } catch (error) {
    console.error("Unable to load booking history:", error);
    return [];
  }
}

function getSavedNotifications() {
  try {
    const savedNotifications = localStorage.getItem(
      NOTIFICATION_STORAGE_KEY
    );

    if (!savedNotifications) return [];

    const parsedNotifications = JSON.parse(savedNotifications);

    if (!Array.isArray(parsedNotifications)) return [];

    return parsedNotifications;
  } catch (error) {
    console.error("Unable to load notifications:", error);
    return [];
  }
}

function getSavedReviews() {
  try {
    const savedReviews = localStorage.getItem(REVIEW_STORAGE_KEY);

    if (!savedReviews) return [];

    const parsedReviews = JSON.parse(savedReviews);

    return Array.isArray(parsedReviews) ? parsedReviews : [];
  } catch (error) {
    console.error("Unable to load customer reviews:", error);
    return [];
  }
}

function getSavedProfile() {
  try {
    const savedProfile = localStorage.getItem(PROFILE_STORAGE_KEY);

    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);

      if (parsedProfile && typeof parsedProfile === "object") {
        return {
          name: parsedProfile.name || "",
          phone: parsedProfile.phone || "",
        };
      }
    }

    const previousBookings = getSavedBookings();
    const latestBooking = previousBookings[0];

    return {
      name: latestBooking?.name || "",
      phone: latestBooking?.phone || "",
    };
  } catch (error) {
    console.error("Unable to load customer profile:", error);
    return { name: "", phone: "" };
  }
}

function BookingApp() {
  const navigate = useNavigate();

  const {
    data,
    error,
    retry,
    isLoading,
    hasError,
  } = useBookingData();

  const isSubmittingRef = useRef(false);

  /* =========================================
     PERMANENT DARK THEME
  ========================================= */

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", "dark");
    document.documentElement.style.colorScheme = "dark";
  }, []);

  /* Booking selections */

  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  /* Customer profile */

  const [profile, setProfile] = useState(getSavedProfile);

  const [name, setName] = useState(() => profile.name);
  const [phone, setPhone] = useState(() => profile.phone);

  /* Validation */

  const [errors, setErrors] = useState({});

  /* Availability */

  const [unavailableSlotIds, setUnavailableSlotIds] = useState([]);
  const [conflictTriggered, setConflictTriggered] = useState(false);
  const [showConflict, setShowConflict] = useState(false);

  /* Booking submission */

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [booking, setBooking] = useState(null);

  /* Application data */

  const [bookingHistory, setBookingHistory] = useState(getSavedBookings);

  const [notifications, setNotifications] = useState(
    getSavedNotifications
  );

  const [reviews, setReviews] = useState(getSavedReviews);

  /* =========================================
     LOCAL STORAGE
  ========================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKING_STORAGE_KEY,
        JSON.stringify(bookingHistory)
      );
    } catch (error) {
      console.error("Unable to save booking history:", error);
    }
  }, [bookingHistory]);

  useEffect(() => {
    try {
      localStorage.setItem(
        NOTIFICATION_STORAGE_KEY,
        JSON.stringify(notifications)
      );
    } catch (error) {
      console.error("Unable to save notifications:", error);
    }
  }, [notifications]);

  useEffect(() => {
    try {
      localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(profile)
      );
    } catch (error) {
      console.error("Unable to save customer profile:", error);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(
        REVIEW_STORAGE_KEY,
        JSON.stringify(reviews)
      );
    } catch (error) {
      console.error("Unable to save customer reviews:", error);
    }
  }, [reviews]);

  /* =========================================
     PROFILE MANAGEMENT
  ========================================= */

  const handleProfileUpdate = (updatedProfile) => {
    const updatedName = updatedProfile.name.trim();
    const updatedPhone = updatedProfile.phone;

    setProfile({
      name: updatedName,
      phone: updatedPhone,
    });

    setName(updatedName);
    setPhone(updatedPhone);
  };

  /* =========================================
     NOTIFICATIONS
  ========================================= */

  const pushNotification = useCallback((notification) => {
    setNotifications((previous) => {
      if (previous.some((item) => item.id === notification.id)) {
        return previous;
      }

      return [notification, ...previous].slice(0, 50);
    });
  }, []);

  const handleMarkRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  /* =========================================
     CUSTOMER REVIEWS
  ========================================= */

  const handleSaveReview = (reviewData) => {
    const { bookingReference, rating, comment } = reviewData;

    const linkedBooking = bookingHistory.find(
      (item) => item.reference === bookingReference
    );

    if (!linkedBooking || linkedBooking.status !== "completed") {
      return false;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return false;
    }

    const trimmedComment = comment.trim();

    if (!trimmedComment || trimmedComment.length > 500) {
      return false;
    }

    setReviews((previous) => {
      const existingReview = previous.find(
        (item) => item.bookingReference === bookingReference
      );

      if (existingReview) {
        return previous.map((item) =>
          item.bookingReference === bookingReference
            ? {
                ...item,
                rating,
                comment: trimmedComment,
                updatedAt: new Date().toISOString(),
              }
            : item
        );
      }

      return [
        {
          id: `review-${Date.now()}`,
          bookingReference,
          serviceName: linkedBooking.serviceName,
          rating,
          comment: trimmedComment,
          createdAt: new Date().toISOString(),
        },
        ...previous,
      ];
    });

    return true;
  };

  const handleDeleteReview = (reviewId) => {
    setReviews((previous) =>
      previous.filter((review) => review.id !== reviewId)
    );
  };

  /* =========================================
     APPOINTMENT REMINDERS
  ========================================= */

  useEffect(() => {
    const checkAppointmentReminders = () => {
      const currentTime = Date.now();
      const reminderWindow = 24 * 60 * 60 * 1000;

      setNotifications((previous) => {
        const additions = bookingHistory
          .filter((item) => item.status === "confirmed")
          .filter((item) => item.date && item.time)
          .map((item) => ({
            booking: item,
            appointmentTime: getAppointmentTimestamp(item),
          }))
          .filter(({ appointmentTime }) => {
            if (appointmentTime === null) return false;

            const difference = appointmentTime - currentTime;

            return difference > 0 && difference <= reminderWindow;
          })
          .filter(({ booking }) => {
            const reminderId = `reminder-${booking.reference}`;

            return !previous.some(
              (notification) => notification.id === reminderId
            );
          })
          .map(({ booking }) => ({
            id: `reminder-${booking.reference}`,
            type: "reminder",
            title: "Appointment reminder",
            message: `Your ${booking.serviceName} appointment is coming up within 24 hours. Reference: ${booking.reference}.`,
            createdAt: new Date().toISOString(),
            read: false,
            bookingReference: booking.reference,
          }));

        if (additions.length === 0) return previous;

        return [...additions, ...previous].slice(0, 50);
      });
    };

    checkAppointmentReminders();

    const interval = window.setInterval(
      checkAppointmentReminders,
      60000
    );

    return () => window.clearInterval(interval);
  }, [bookingHistory]);

  /* =========================================
     SLOT AVAILABILITY
  ========================================= */

  const availabilitySlots = useMemo(() => {
    if (!data) return [];

    const occupiedSlotIds = bookingHistory
      .filter((item) => item.status !== "cancelled")
      .map((item) => `${item.date}T${item.time}`);

    return data.slots.map((slot) => ({
      ...slot,
      free:
        slot.free &&
        !unavailableSlotIds.includes(slot.id) &&
        !occupiedSlotIds.includes(slot.id),
    }));
  }, [data, unavailableSlotIds, bookingHistory]);

  const visibleSlots = useMemo(() => {
    if (!selectedDate) return [];

    return availabilitySlots.filter(
      (slot) => slot.date === selectedDate
    );
  }, [availabilitySlots, selectedDate]);

  const currentService = data?.services.find(
    (service) => service.id === selectedService
  );

  const currentSlot = visibleSlots.find(
    (slot) => slot.id === selectedSlot && slot.free
  );

  /* =========================================
     BOOKING FORM HANDLERS
  ========================================= */

  const handleServiceSelect = (serviceId) => {
    setSelectedService(serviceId);

    setErrors((previous) => ({
      ...previous,
      service: "",
    }));
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedSlot("");
    setShowConflict(false);

    setErrors((previous) => ({
      ...previous,
      date: "",
      slot: "",
    }));
  };

  const handleSlotSelect = (slotId) => {
    const slot = visibleSlots.find((item) => item.id === slotId);

    if (!slot?.free) return;

    setSelectedSlot(slotId);
    setShowConflict(false);

    setErrors((previous) => ({
      ...previous,
      slot: "",
    }));
  };

  const handleNameChange = (value) => {
    setName(value);

    if (errors.name) {
      setErrors((previous) => ({
        ...previous,
        name: "",
      }));
    }
  };

  const handlePhoneChange = (value) => {
    setPhone(value);

    if (errors.phone) {
      setErrors((previous) => ({
        ...previous,
        phone: "",
      }));
    }
  };

  /* =========================================
     BOOKING SUBMISSION
  ========================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSubmittingRef.current) return;

    const validationErrors = validateCustomerDetails({
      name,
      phone,
    });

    if (!selectedService) {
      validationErrors.service = "Please select an appliance.";
    }

    if (!selectedDate) {
      validationErrors.date = "Please select an appointment date.";
    }

    if (!selectedSlot || !currentSlot) {
      validationErrors.slot = "Please select an available time slot.";
    }

    setErrors(validationErrors);

    if (Object.values(validationErrors).some(Boolean)) return;

    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => window.setTimeout(resolve, 700));

      // Keep the existing assessment conflict simulation.
      if (
        selectedSlot === SIMULATED_CONFLICT_SLOT &&
        !conflictTriggered
      ) {
        setUnavailableSlotIds((previous) =>
          previous.includes(selectedSlot)
            ? previous
            : [...previous, selectedSlot]
        );

        setConflictTriggered(true);
        setShowConflict(true);
        return;
      }

      // Recheck availability immediately before confirmation.
      const availabilityResult =
        await validateSlotBeforeConfirmation({
          slotId: selectedSlot,
          slots: availabilitySlots,
          bookings: bookingHistory,
        });

      if (!availabilityResult.available) {
        setUnavailableSlotIds((previous) =>
          previous.includes(selectedSlot)
            ? previous
            : [...previous, selectedSlot]
        );

        setShowConflict(true);

        setErrors((previous) => ({
          ...previous,
          slot: availabilityResult.message,
        }));

        return;
      }

      const confirmedSlot = availabilitySlots.find(
        (slot) => slot.id === selectedSlot
      );

      if (!confirmedSlot?.free) {
        setShowConflict(true);
        return;
      }

      const reference = `SR-${Date.now().toString().slice(-8)}`;

      const servicePrice = currentService.price;
      const visitFee = data.visitFee;
      const total = servicePrice + visitFee;

      const confirmedBooking = {
        reference,
        slotId: selectedSlot,
        name: name.trim(),
        phone,
        serviceName: currentService.name,
        servicePrice,
        visitFee,
        total,
        date: selectedDate,
        time: confirmedSlot.time,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };

      setBooking(confirmedBooking);

      setBookingHistory((previous) =>
        [confirmedBooking, ...previous].slice(0, 20)
      );

      setProfile((previous) => ({
        name: previous.name || confirmedBooking.name,
        phone: previous.phone || confirmedBooking.phone,
      }));

      pushNotification({
        id: `booking-confirmed-${reference}`,
        type: "confirmed",
        title: "Booking confirmed!",
        message: `Your ${currentService.name} appointment has been confirmed for ${selectedDate} at ${confirmedSlot.time}. Reference: ${reference}.`,
        createdAt: new Date().toISOString(),
        read: false,
        bookingReference: reference,
      });

      navigate("/booking/success");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleConflictRetry = () => {
    setSelectedSlot("");
    setShowConflict(false);

    setErrors((previous) => ({
      ...previous,
      slot: "",
    }));
  };

  /* =========================================
     BOOKING MANAGEMENT
  ========================================= */

  const handleCancelBooking = (reference) => {
    const cancelledBooking = bookingHistory.find(
      (item) => item.reference === reference
    );

    if (
      !cancelledBooking ||
      cancelledBooking.status !== "confirmed"
    ) {
      return;
    }

    setBookingHistory((previous) =>
      previous.map((item) =>
        item.reference === reference
          ? {
              ...item,
              status: "cancelled",
              cancelledAt: new Date().toISOString(),
            }
          : item
      )
    );

    pushNotification({
      id: `booking-cancelled-${reference}`,
      type: "cancelled",
      title: "Booking cancelled",
      message: `Your ${cancelledBooking.serviceName} appointment (${reference}) has been marked as cancelled.`,
      createdAt: new Date().toISOString(),
      read: false,
      bookingReference: reference,
    });
  };

  const handleRescheduleBooking = (reference, newSlotId) => {
    const existingBooking = bookingHistory.find(
      (item) => item.reference === reference
    );

    if (
      !existingBooking ||
      existingBooking.status !== "confirmed"
    ) {
      return false;
    }

    const targetSlot = data?.slots.find(
      (slot) => slot.id === newSlotId
    );

    if (!targetSlot || !targetSlot.free) {
      return false;
    }

    if (unavailableSlotIds.includes(newSlotId)) {
      return false;
    }

    const occupiedByAnotherBooking = bookingHistory.some(
      (item) =>
        item.reference !== reference &&
        item.status !== "cancelled" &&
        `${item.date}T${item.time}` === newSlotId
    );

    if (occupiedByAnotherBooking) {
      return false;
    }

    if (
      existingBooking.date === targetSlot.date &&
      existingBooking.time === targetSlot.time
    ) {
      return false;
    }

    const previousDate = existingBooking.date;
    const previousTime = existingBooking.time;
    const now = new Date().toISOString();

    const updatedBooking = {
      ...existingBooking,
      slotId: newSlotId,
      date: targetSlot.date,
      time: targetSlot.time,
      rescheduledAt: now,
      previousAppointment: {
        date: previousDate,
        time: previousTime,
      },
    };

    setBookingHistory((previous) =>
      previous.map((item) =>
        item.reference === reference ? updatedBooking : item
      )
    );

    setBooking((previous) =>
      previous?.reference === reference ? updatedBooking : previous
    );

    pushNotification({
      id: `booking-rescheduled-${reference}-${Date.now()}`,
      type: "confirmed",
      title: "Appointment rescheduled!",
      message: `Your ${existingBooking.serviceName} appointment has been moved to ${targetSlot.date} at ${targetSlot.time}. Reference: ${reference}.`,
      createdAt: now,
      read: false,
      bookingReference: reference,
    });

    return true;
  };

  const handleCompleteBooking = (reference) => {
    const existingBooking = bookingHistory.find(
      (item) => item.reference === reference
    );

    if (
      !existingBooking ||
      existingBooking.status !== "confirmed"
    ) {
      return false;
    }

    if (!IS_DEVELOPMENT && !isAppointmentPast(existingBooking)) {
      return false;
    }

    const completedAt = new Date().toISOString();

    setBookingHistory((previous) =>
      previous.map((item) =>
        item.reference === reference
          ? {
              ...item,
              status: "completed",
              completedAt,
              ...(IS_DEVELOPMENT && !isAppointmentPast(item)
                ? { developmentTestCompletion: true }
                : {}),
            }
          : item
      )
    );

    return true;
  };

  const handleAdminUpdateBookingStatus = (reference, newStatus) => {
    if (!["completed", "cancelled"].includes(newStatus)) {
      return false;
    }

    const existingBooking = bookingHistory.find(
      (item) => item.reference === reference
    );

    if (
      !existingBooking ||
      existingBooking.status !== "confirmed"
    ) {
      return false;
    }

    if (newStatus === "completed") {
      return handleCompleteBooking(reference);
    }

    if (newStatus === "cancelled") {
      handleCancelBooking(reference);
      return true;
    }

    return false;
  };

  /* =========================================
     NEW BOOKING
  ========================================= */

  const handleNewBooking = () => {
    setSelectedService("");
    setSelectedDate("");
    setSelectedSlot("");

    setName(profile.name);
    setPhone(profile.phone);

    setErrors({});

    setUnavailableSlotIds([]);
    setConflictTriggered(false);
    setShowConflict(false);

    setBooking(null);
    navigate("/booking");
  };

  /* =========================================
     APPLICATION UI
  ========================================= */

  return (
    <div className="app-shell">
      <Header />

      <div className="notification-toolbar container">
        <NotificationCenter
          notifications={notifications}
          onMarkRead={handleMarkRead}
          onMarkAllRead={handleMarkAllRead}
          onClearAll={handleClearNotifications}
        />
      </div>

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/booking"
          element={
            <BookingPage
              data={data}
              error={error}
              retry={retry}
              isLoading={isLoading}
              hasError={hasError}
              selectedService={selectedService}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              name={name}
              phone={phone}
              errors={errors}
              visibleSlots={visibleSlots}
              availabilitySlots={availabilitySlots}
              currentService={currentService}
              currentSlot={currentSlot}
              showConflict={showConflict}
              isSubmitting={isSubmitting}
              onServiceSelect={handleServiceSelect}
              onDateSelect={handleDateSelect}
              onSlotSelect={handleSlotSelect}
              onNameChange={handleNameChange}
              onPhoneChange={handlePhoneChange}
              onSubmit={handleSubmit}
              onConflictRetry={handleConflictRetry}
            />
          }
        />

        <Route
          path="/my-bookings"
          element={
            <MyBookingsPage
              bookings={bookingHistory}
              slots={data?.slots || []}
              reviews={reviews}
              onSaveReview={handleSaveReview}
              onDeleteReview={handleDeleteReview}
              onCancelBooking={handleCancelBooking}
              onRescheduleBooking={handleRescheduleBooking}
              onCompleteBooking={handleCompleteBooking}
            />
          }
        />

        <Route
          path="/profile"
          element={
            <ProfilePage
              profile={profile}
              bookings={bookingHistory}
              notifications={notifications}
              onSaveProfile={handleProfileUpdate}
            />
          }
        />

        <Route
          path="/admin"
          element={
            <AdminDashboard
              bookings={bookingHistory}
              onUpdateBookingStatus={handleAdminUpdateBookingStatus}
            />
          }
        />

        <Route
          path="/booking/success"
          element={
            booking ? (
              <BookingSuccess
                booking={booking}
                onNewBooking={handleNewBooking}
              />
            ) : (
              <Navigate to="/booking" replace />
            )
          }
        />

        <Route
          path="*"
          element={<NotFoundPage />}
        />
      </Routes>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>© 2026 Sunrise Repairs</span>
          <span>Made for easier home repairs in Pune.</span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BookingApp />
    </BrowserRouter>
  );
}

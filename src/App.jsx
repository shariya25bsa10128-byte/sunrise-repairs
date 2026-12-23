
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import useBookingData from "./hooks/useBookingData";
import ServiceSelector from "./components/ServiceSelector";
import DateSelector from "./components/DateSelector";
import SlotSelector from "./components/SlotSelector";
import CustomerForm from "./components/CustomerForm";
import BookingSummary from "./components/BookingSummary";
import Confirmation from "./components/Confirmation";
import "./App.css";

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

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

export default function App() {
  const { data, loading, error, retry } = useBookingData();

  const [serviceId, setServiceId] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
  });
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState(null);
  const [conflict, setConflict] = useState(false);
  const [unavailableSlotIds, setUnavailableSlotIds] = useState([]);

  if (loading) {
    return (
      <main className="status-page">
        <div className="status-card">
          <div className="loading-spinner" />
          <h2>Preparing your booking</h2>
          <p>Finding the latest services and available appointments...</p>
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="status-page">
        <div className="status-card">
          <div className="status-icon error-icon">
            <AlertCircle size={30} />
          </div>
          <h2>We couldn't load booking details</h2>
          <p>{error || "Something went wrong. Please try again."}</p>
          <button className="primary-button" onClick={retry}>
            <RefreshCw size={17} />
            Try again
          </button>
        </div>
      </main>
    );
  }

  const selectedService = data.services.find(
    (service) => service.id === serviceId
  );

  const dates = [...new Set(data.slots.map((slot) => slot.date))];

  const availableSlots = data.slots.filter(
    (slot) =>
      slot.date === selectedDate &&
      slot.free &&
      !unavailableSlotIds.includes(slot.id)
  );

  const currentSlot = data.slots.find(
    (slot) => slot.id === selectedSlot
  );

  const total = selectedService
    ? selectedService.price + data.visitFee
    : 0;

  function handleServiceSelect(id) {
    setServiceId(id);
  }

  function handleContinueToSchedule() {
    setSelectedDate(dates[0] || "");
    setSelectedSlot("");
    setConflict(false);
    setStep(2);
  }

  function handleDateSelect(date) {
    setSelectedDate(date);
    setSelectedSlot("");
    setConflict(false);
  }

  function handleCustomerChange(event) {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleCustomerSubmit(event) {
    event.preventDefault();

    if (!selectedService || !currentSlot) {
      setConflict(true);
      setStep(2);
      return;
    }

    const slotIsUnavailable =
      !currentSlot.free ||
      unavailableSlotIds.includes(currentSlot.id);

    if (slotIsUnavailable) {
      setConflict(true);
      setSelectedSlot("");
      setStep(2);
      return;
    }

    const newBooking = {
      id: `SR-${Date.now().toString().slice(-6)}`,
      service: selectedService,
      date: selectedDate,
      time: currentSlot.time,
      customer,
      total,
    };

    setBooking(newBooking);
    setConflict(false);
    setStep(4);
  }

  function handleRestart() {
    setServiceId("");
    setSelectedDate("");
    setSelectedSlot("");
    setCustomer({ name: "", phone: "" });
    setBooking(null);
    setConflict(false);
    setUnavailableSlotIds([]);
    setStep(1);
  }

  function handleSimulateSlotTaken() {
    if (!selectedSlot) return;

    setUnavailableSlotIds((previous) => [
      ...previous,
      selectedSlot,
    ]);
    setSelectedSlot("");
    setConflict(true);
  }

  if (step === 4 && booking) {
    return (
      <Confirmation
        booking={booking}
        onRestart={handleRestart}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a href="/" className="brand">
          <span className="brand-mark">
            <Wrench size={21} />
          </span>
          <span>
            <strong>Sunrise Repairs</strong>
            <small>REPAIR MADE SIMPLE</small>
          </span>
        </a>

        <div className="header-trust">
          <ShieldCheck size={17} />
          <span>Reliable home repairs</span>
        </div>
      </header>

      <main className="main-content">
        <section className="intro-section">
          <span className="eyebrow">HOME SERVICE BOOKING</span>
          <h1>Let's get it fixed.</h1>
          <p>
            Book a trusted repair service for your home in just a few
            simple steps.
          </p>
        </section>

        <div className="booking-layout">
          <div className="booking-main">
            <div className="progress-section">
              <div className="progress-labels">
                <span className={step >= 1 ? "active" : ""}>
                  01 Service
                </span>
                <span className={step >= 2 ? "active" : ""}>
                  02 Schedule
                </span>
                <span className={step >= 3 ? "active" : ""}>
                  03 Details
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: `${((step - 1) / 2) * 100}%` }}
                />
              </div>
            </div>

            {step === 1 && (
              <ServiceSelector
                services={data.services}
                selectedService={serviceId}
                onSelect={handleServiceSelect}
                onContinue={handleContinueToSchedule}
              />
            )}

            {step === 2 && (
              <section className="form-section">
                <div className="section-heading">
                  <div>
                    <span className="step-label">STEP 02</span>
                    <h2>Choose a convenient time</h2>
                    <p>Select an available date and appointment slot.</p>
                  </div>
                </div>

                {conflict && (
                  <div className="alert-message" role="alert">
                    <AlertCircle size={19} />
                    <span>
                      Sorry, this slot is no longer available. Please
                      choose another time.
                    </span>
                  </div>
                )}

                <DateSelector
                  dates={dates}
                  slots={data.slots}
                  selectedDate={selectedDate}
                  onSelect={handleDateSelect}
                />

                <SlotSelector
                  slots={availableSlots}
                  selectedSlot={selectedSlot}
                  onSelect={setSelectedSlot}
                />

                <div className="button-row">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setStep(1)}
                  >
                    <ArrowLeft size={17} />
                    Back
                  </button>

                  <button
                    type="button"
                    className="primary-button"
                    disabled={!selectedSlot}
                    onClick={() => {
                      setConflict(false);
                      setStep(3);
                    }}
                  >
                    Continue
                  </button>
                </div>

                {import.meta.env.DEV && selectedSlot && (
                  <button
                    type="button"
                    className="test-action"
                    onClick={handleSimulateSlotTaken}
                  >
                    Test: simulate this slot being taken
                  </button>
                )}
              </section>
            )}

            {step === 3 && (
              <CustomerForm
                customer={customer}
                onChange={handleCustomerChange}
                onSubmit={handleCustomerSubmit}
                onBack={() => setStep(2)}
              />
            )}
          </div>

          <BookingSummary
            service={selectedService}
            date={selectedDate ? formatDate(selectedDate) : ""}
            time={currentSlot ? formatTime(currentSlot.time) : ""}
            visitFee={data.visitFee}
            total={total}
          />
        </div>

        <footer className="site-footer">
          <span>© 2026 Sunrise Repairs</span>
          <span>Making home repairs simpler.</span>
        </footer>
      </main>
    </div>
  );
}

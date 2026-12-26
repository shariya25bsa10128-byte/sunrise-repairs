
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import {
  Sun,
  LoaderCircle,
  ShieldCheck,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

import ServiceSelector from "../components/ServiceSelector";
import DateSelector from "../components/DateSelector";
import SlotGrid from "../components/SlotGrid";
import CustomerForm from "../components/CustomerForm";
import BookingSummary from "../components/BookingSummary";
import BookingError from "../components/BookingError";
import BookingProgress from "../components/BookingProgress";

import "../styles/booking-hero-image.css";

export default function BookingPage({
  data,
  error,
  retry,
  isLoading,
  hasError,
  selectedService,
  selectedDate,
  selectedSlot,
  name,
  phone,
  errors,
  visibleSlots,
  availabilitySlots,
  currentService,
  currentSlot,
  showConflict,
  isSubmitting,
  onServiceSelect,
  onDateSelect,
  onSlotSelect,
  onNameChange,
  onPhoneChange,
  onSubmit,
  onConflictRetry,
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedService = searchParams.get("service");

  // Automatically select the appliance passed from the Home page.
  useEffect(() => {
    if (!data || !requestedService) return;

    const serviceExists = data.services.some(
      (service) => service.id === requestedService
    );

    if (serviceExists) {
      onServiceSelect(requestedService);
    }

    setSearchParams({}, { replace: true });
  }, [data, requestedService, onServiceSelect, setSearchParams]);

  if (!data && isLoading) {
    return (
      <main className="container app-loading">
        <div className="loading-icon">
          <LoaderCircle size={30} className="loading-spinner" />
        </div>

        <h1>Getting things ready</h1>

        <p>
          We're loading our services and available appointment slots.
        </p>
      </main>
    );
  }

  if (!data && hasError) {
    return (
      <main className="container app-message">
        <BookingError
          type="network"
          message={error}
          onRetry={retry}
        />
      </main>
    );
  }

  if (!data) return null;

  const dates = [...new Set(
    data.slots.map((slot) => slot.date)
  )].sort();

  return (
    <main className="container booking-page">

      {/* Booking Hero */}
      <section className="hero-section booking-hero">

        <div className="hero-copy">
          <span className="hero-eyebrow">
            <Sun size={15} />
            YOUR HOME, OUR PRIORITY
          </span>

          <h1>
            Repairs made easy.
            <br />
            <span>Comfort restored.</span>
          </h1>

          <p>
            Book a trusted home appliance repair service
            in just a few simple steps.
          </p>

          <div className="hero-trust">
            <span>
              <ShieldCheck size={15} />
              Simple booking
            </span>

            <span>
              <CalendarDays size={15} />
              Flexible slots
            </span>
          </div>
        </div>

        {/* Real Appliance Repair Image */}
        <div className="booking-hero-image" aria-hidden="true">
          <img
            src="/images/sunrise-booking-hero.png"
            alt=""
            className="booking-hero-photo"
            fetchPriority="high"
          />
        </div>

      </section>

      {/* Booking Progress */}
      <BookingProgress
        selectedService={selectedService}
        selectedDate={selectedDate}
        selectedSlot={selectedSlot}
        name={name}
        phone={phone}
      />

      <div className="booking-layout">

        {/* Booking Form */}
        <form
          className="booking-main"
          onSubmit={onSubmit}
          noValidate
        >
          <ServiceSelector
            services={data.services}
            selectedService={selectedService}
            onSelect={onServiceSelect}
          />

          {errors.service && (
            <p className="field-error" role="alert">
              {errors.service}
            </p>
          )}

          <DateSelector
            dates={dates}
            slots={availabilitySlots}
            selectedDate={selectedDate}
            onSelect={onDateSelect}
          />

          {errors.date && (
            <p className="field-error" role="alert">
              {errors.date}
            </p>
          )}

          <SlotGrid
            slots={visibleSlots}
            selectedSlot={selectedSlot}
            selectedDate={selectedDate}
            onSelect={onSlotSelect}
          />

          {errors.slot && (
            <p className="field-error" role="alert">
              {errors.slot}
            </p>
          )}

          {showConflict && (
            <div className="conflict-container" role="alert">
              <BookingError
                type="slot"
                onRetry={onConflictRetry}
                onBack={onConflictRetry}
              />
            </div>
          )}

          <CustomerForm
            name={name}
            phone={phone}
            onNameChange={onNameChange}
            onPhoneChange={onPhoneChange}
            errors={errors}
          />

          <button
            type="submit"
            className="confirm-booking-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  size={18}
                  className="loading-spinner"
                />
                Checking availability...
              </>
            ) : (
              <>
                Confirm your booking
                <ArrowRight size={19} />
              </>
            )}
          </button>

          <p className="booking-terms">
            <ShieldCheck size={14} />
            No payment required to submit this demo booking.
          </p>
        </form>

        {/* Booking Summary */}
        <aside className="booking-sidebar">
          <div className="sidebar-sticky">
            <BookingSummary
              service={currentService}
              date={selectedDate}
              slot={currentSlot}
              visitFee={data.visitFee}
            />

            <div className="sidebar-help">
              <ShieldCheck size={18} />

              <div>
                <strong>Simple & transparent</strong>

                <p>
                  Review your service and estimated charges
                  before confirming.
                </p>
              </div>
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
}

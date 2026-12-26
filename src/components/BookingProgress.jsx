import {
  Check,
  ClipboardList,
  CalendarDays,
  Clock3,
  UserRound,
} from "lucide-react";

const steps = [
  {
    id: 1,
    label: "Service",
    description: "Choose appliance",
    icon: ClipboardList,
  },
  {
    id: 2,
    label: "Date",
    description: "Pick a day",
    icon: CalendarDays,
  },
  {
    id: 3,
    label: "Time",
    description: "Select a slot",
    icon: Clock3,
  },
  {
    id: 4,
    label: "Details",
    description: "Your contact info",
    icon: UserRound,
  },
];

export default function BookingProgress({
  selectedService,
  selectedDate,
  selectedSlot,
  name,
  phone,
}) {
  const completed = [
    Boolean(selectedService),
    Boolean(selectedDate),
    Boolean(selectedSlot),
    Boolean(name.trim() && phone.length === 10),
  ];

  const currentStep = completed.findIndex((value) => !value);
  const activeStep = currentStep === -1 ? 4 : currentStep;

  const progress = (completed.filter(Boolean).length / 4) * 100;

  return (
    <section
      className="booking-progress"
      aria-label="Booking progress"
    >
      <div className="progress-heading">
        <div>
          <span className="progress-eyebrow">YOUR BOOKING JOURNEY</span>
          <h2>Let's get your appliance fixed</h2>
        </div>

        <span className="progress-count">
          {completed.filter(Boolean).length}/4 completed
        </span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label="Booking completion"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="progress-track-fill"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="progress-steps">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isComplete = completed[index];
          const isCurrent = index === activeStep;

          return (
            <div
              className={`progress-step ${
                isComplete ? "completed" : ""
              } ${isCurrent ? "current" : ""}`}
              key={step.id}
              aria-current={isCurrent ? "step" : undefined}
            >
              <div className="progress-step-icon">
                {isComplete ? (
                  <Check size={17} strokeWidth={2.8} />
                ) : (
                  <Icon size={17} />
                )}
              </div>

              <div className="progress-step-copy">
                <span className="progress-step-label">
                  {step.label}
                </span>
                <span className="progress-step-description">
                  {step.description}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
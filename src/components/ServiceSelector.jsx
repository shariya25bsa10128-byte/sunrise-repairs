
import {
  Wind,
  Refrigerator,
  WashingMachine,
  Thermometer,
  CheckCircle2,
  Wrench,
} from "lucide-react";

const serviceIcons = {
  ac: Wind,
  fridge: Refrigerator,
  wm: WashingMachine,
  geyser: Thermometer,
};

export default function ServiceSelector({
  services,
  selectedService,
  onSelect,
  onContinue,
}) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <div>
          <span className="step-label">STEP 01</span>
          <h2>What needs fixing?</h2>
          <p>Choose the appliance you'd like us to repair.</p>
        </div>
        <Wrench size={23} />
      </div>

      <div className="service-grid">
        {services.map((service) => {
          const Icon = serviceIcons[service.id] || Wrench;
          const selected = selectedService === service.id;

          return (
            <button
              key={service.id}
              type="button"
              className={`service-card ${selected ? "selected" : ""}`}
              onClick={() => onSelect(service.id)}
              aria-pressed={selected}
            >
              <span className="service-icon">
                <Icon size={25} />
              </span>

              <span className="service-name">{service.name}</span>

              <strong>₹{service.price}</strong>

              {selected && (
                <CheckCircle2
                  className="selected-check"
                  size={19}
                />
              )}
            </button>
          );
        })}
      </div>

      <button
        className="primary-button full-button"
        disabled={!selectedService}
        onClick={onContinue}
      >
        Continue to schedule
      </button>
    </section>
  );
}

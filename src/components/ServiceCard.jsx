
import {
  Wind,
  Refrigerator,
  WashingMachine,
  Droplets,
  Check,
} from "lucide-react";

const serviceIcons = {
  ac: Wind,
  fridge: Refrigerator,
  wm: WashingMachine,
  geyser: Droplets,
};

const serviceDescriptions = {
  ac: "Cooling issues, servicing & repairs",
  fridge: "Cooling problems & appliance repairs",
  wm: "Drum, drainage & spin issues",
  geyser: "Heating issues & maintenance",
};

export default function ServiceCard({
  service,
  selected,
  onSelect,
}) {
  const Icon = serviceIcons[service.id] || Wind;

  return (
    <button
      type="button"
      className={`service-card ${selected ? "selected" : ""}`}
      onClick={() => onSelect(service.id)}
      aria-pressed={selected}
    >
      <span className="service-icon">
        <Icon size={25} strokeWidth={1.8} />
      </span>

      <span className="service-card-content">
        <span className="service-name">{service.name}</span>
        <span className="service-description">
          {serviceDescriptions[service.id] || "Professional home repair"}
        </span>
        <span className="service-price">
          ₹{service.price.toLocaleString("en-IN")}
          <span> onwards</span>
        </span>
      </span>

      <span className="service-check" aria-hidden="true">
        {selected && <Check size={15} strokeWidth={3} />}
      </span>
    </button>
  );
}

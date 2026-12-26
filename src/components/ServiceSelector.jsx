
import { Sparkles } from "lucide-react";
import ServiceCard from "./ServiceCard";

export default function ServiceSelector({
  services,
  selectedService,
  onSelect,
}) {
  return (
    <section className="booking-section" aria-labelledby="service-heading">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            <Sparkles size={13} />
            WHAT NEEDS FIXING?
          </span>

          <h2 id="service-heading">Choose your appliance</h2>

          <p>Select the appliance you'd like us to repair.</p>
        </div>

        <span className="section-step">01 / 04</span>
      </div>

      <div className="service-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            selected={selectedService === service.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

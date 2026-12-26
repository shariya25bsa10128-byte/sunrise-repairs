
import { UserRound, Phone, ShieldCheck } from "lucide-react";

export default function CustomerForm({
  name,
  phone,
  onNameChange,
  onPhoneChange,
  errors = {},
}) {
  return (
    <section className="booking-section" aria-labelledby="customer-heading">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">
            <UserRound size={13} />
            ALMOST THERE
          </span>

          <h2 id="customer-heading">Your contact details</h2>

          <p>Where should our technician reach you?</p>
        </div>

        <span className="section-step">04 / 04</span>
      </div>

      <div className="customer-form">
        <div className="form-field">
          <label htmlFor="customer-name">Full name</label>

          <div className={`input-wrapper ${errors.name ? "input-error" : ""}`}>
            <UserRound size={18} aria-hidden="true" />

            <input
              id="customer-name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => onNameChange(event.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              maxLength={80}
            />
          </div>

          {errors.name && (
            <p className="field-error" id="name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="customer-phone">Mobile number</label>

          <div className={`input-wrapper ${errors.phone ? "input-error" : ""}`}>
            <Phone size={18} aria-hidden="true" />

            <span className="phone-prefix">+91</span>

            <input
              id="customer-phone"
              type="tel"
              name="phone"
              autoComplete="tel-national"
              inputMode="numeric"
              placeholder="10-digit mobile number"
              value={phone}
              onChange={(event) =>
                onPhoneChange(event.target.value.replace(/\D/g, "").slice(0, 10))
              }
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              maxLength={10}
            />
          </div>

          {errors.phone && (
            <p className="field-error" id="phone-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="privacy-note">
          <ShieldCheck size={17} />
          <span>This demo does not send your details to a server.</span>
        </div>
      </div>
    </section>
  );
}

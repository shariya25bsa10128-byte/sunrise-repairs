
import { UserRound, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function CustomerForm({
  customer,
  onChange,
  onSubmit,
  onBack,
}) {
  return (
    <section className="form-section">
      <div className="section-heading">
        <div>
          <span className="step-label">STEP 03</span>
          <h2>Your contact details</h2>
          <p>Who should our repair professional contact?</p>
        </div>
        <UserRound size={23} />
      </div>

      <form onSubmit={onSubmit} className="customer-form">
        <label htmlFor="name">Full name</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Enter your full name"
          value={customer.name}
          onChange={onChange}
          required
          minLength={2}
        />

        <label htmlFor="phone">Mobile number</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="10-digit mobile number"
          value={customer.phone}
          onChange={onChange}
          pattern="[6-9][0-9]{9}"
          title="Enter a valid 10-digit Indian mobile number"
          maxLength={10}
          required
        />

        <div className="button-row">
          <button
            type="button"
            className="secondary-button"
            onClick={onBack}
          >
            <ArrowLeft size={17} />
            Back
          </button>

          <button type="submit" className="primary-button">
            Confirm booking
            <CheckCircle2 size={17} />
          </button>
        </div>
      </form>
    </section>
  );
}

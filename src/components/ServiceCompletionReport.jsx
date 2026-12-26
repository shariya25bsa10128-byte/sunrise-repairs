
import {
  ClipboardCheck,
  Wrench,
  CalendarCheck,
  IndianRupee,
  FileText,
  CheckCircle2,
  Printer,
  ShieldCheck,
} from "lucide-react";

import "../styles/service-completion-report.css";
import "../styles/service-completion-report-print.css";

function formatDate(dateValue) {
  if (!dateValue) return "Not available";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) {
    return String(dateValue);
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getServiceName(booking) {
  return (
    booking.serviceName ||
    booking.service?.name ||
    booking.service ||
    "Home appliance repair"
  );
}

function getEstimatedTotal(booking) {
  const value =
    booking.total ??
    booking.totalAmount ??
    booking.estimatedTotal;

  return Number.isFinite(Number(value))
    ? Number(value)
    : null;
}

function getSampleWork(serviceName) {
  const service = String(serviceName).toLowerCase();

  if (service.includes("ac")) {
    return [
      "General appliance inspection",
      "Cooling performance assessment",
      "System operation testing",
    ];
  }

  if (service.includes("fridge")) {
    return [
      "Refrigerator inspection",
      "Cooling performance assessment",
      "Temperature and operation testing",
    ];
  }

  if (service.includes("washing")) {
    return [
      "Washing machine inspection",
      "Wash cycle assessment",
      "Drainage and operation testing",
    ];
  }

  if (service.includes("geyser")) {
    return [
      "Geyser safety inspection",
      "Heating performance assessment",
      "Operational testing",
    ];
  }

  return [
    "General appliance inspection",
    "Fault assessment",
    "Operational testing",
  ];
}

export default function ServiceCompletionReport({ booking }) {
  if (!booking || booking.status !== "completed") {
    return null;
  }

  const serviceName = getServiceName(booking);
  const estimatedTotal = getEstimatedTotal(booking);
  const workItems = getSampleWork(serviceName);

  const completionDate =
    booking.completedAt || booking.date;

  function handlePrint() {
    window.print();
  }

  return (
    <section className="service-completion-report">
      <div className="completion-report-heading">
        <div className="completion-report-icon">
          <ClipboardCheck size={21} />
        </div>

        <div>
          <h4>Service completion report</h4>
          <p>Your completed appointment summary</p>
        </div>

        <span className="completion-report-status">
          <CheckCircle2 size={13} />
          Completed
        </span>
      </div>

      <div className="completion-report-banner">
        <div className="completion-report-banner-icon">
          <ShieldCheck size={25} />
        </div>

        <div>
          <strong>Appointment marked completed</strong>
          <p>
            Your booking has been marked as completed
            in Sunrise Repairs.
          </p>
        </div>
      </div>

      <div className="completion-report-overview">
        <div>
          <span>Service</span>
          <strong>{serviceName}</strong>
        </div>

        <div>
          <span>Booking reference</span>
          <strong>
            {booking.reference || booking.id || "Not available"}
          </strong>
        </div>

        <div>
          <span>Completion date</span>
          <strong>{formatDate(completionDate)}</strong>
        </div>
      </div>

      <div className="completion-report-section">
        <div className="completion-report-section-heading">
          <Wrench size={17} />
          <h5>Work performed</h5>
        </div>

        <ul className="completion-report-work-list">
          {workItems.map((item, index) => (
            <li key={index}>
              <CheckCircle2 size={15} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="completion-report-section">
        <div className="completion-report-section-heading">
          <FileText size={17} />
          <h5>Technician notes</h5>
        </div>

        <div className="completion-report-notes">
          <p>
            This demonstration report does not contain
            actual technician notes. Service observations
            can be added when a technician reporting
            workflow is implemented.
          </p>
        </div>
      </div>

      <div className="completion-report-cost">
        <div>
          <div className="completion-report-section-heading">
            <IndianRupee size={17} />
            <h5>Estimated charges</h5>
          </div>

          <span>Based on the original booking estimate</span>
        </div>

        <strong>
          {estimatedTotal === null
            ? "Not available"
            : `₹${estimatedTotal.toLocaleString("en-IN")}`}
        </strong>
      </div>

      <div className="completion-report-footer">
        <div className="completion-report-disclaimer">
          <CalendarCheck size={15} />
          <span>
            Sample digital service report. Not proof of
            payment or an actual technician inspection.
          </span>
        </div>

        <button
          type="button"
          className="completion-report-print"
          onClick={handlePrint}
        >
          <Printer size={15} />
          Save as PDF
        </button>
      </div>
    </section>
  );
}

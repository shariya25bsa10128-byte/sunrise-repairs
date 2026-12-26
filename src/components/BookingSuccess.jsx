
import { useState } from "react";

import {
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Printer,
  Download,
} from "lucide-react";

import BookingInvoice from "./BookingInvoice";

import "../styles/booking-confirmation.css";
import "../styles/invoice-print.css";

export default function BookingSuccess({ booking, onNewBooking }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(booking.reference);

      setCopied(true);
      setCopyError(false);

      window.setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      setCopyError(true);
      setCopied(false);
    }
  };

  return (
    <main className="booking-success-page">
      <div className="confirmation-container">

        <section className="confirmation-hero">
          <div className="confirmation-success-icon">
            <CheckCircle2 size={43} strokeWidth={1.8} />
          </div>

          <span className="confirmation-eyebrow">
            BOOKING CONFIRMED
          </span>

          <h1>
            You're all <span>set!</span>
          </h1>

          <p>
            Thank you for choosing Sunrise Repairs.
            Your appointment has been successfully confirmed.
          </p>
        </section>

        <div className="invoice-reference-actions">
          <button
            type="button"
            onClick={handleCopyReference}
            aria-label="Copy booking reference"
          >
            {copied ? (
              <>
                <Check size={15} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={15} />
                Copy booking reference
              </>
            )}
          </button>

          {copyError && (
            <span role="status">
              Unable to copy. Please copy your reference manually.
            </span>
          )}
        </div>

        <BookingInvoice booking={booking} />

        <div className="confirmation-actions">
          <button
            type="button"
            className="receipt-print-button"
            onClick={handlePrint}
          >
            <Printer size={18} />
            Print invoice
          </button>

          <button
            type="button"
            className="receipt-download-button"
            onClick={handlePrint}
          >
            <Download size={18} />
            Save as PDF
          </button>
        </div>

        <button
          type="button"
          className="new-booking-button"
          onClick={onNewBooking}
        >
          Book another service
          <ArrowRight size={18} />
        </button>

        <p className="confirmation-footer-note">
          Your booking details are displayed locally in this demo.
        </p>

      </div>
    </main>
  );
}

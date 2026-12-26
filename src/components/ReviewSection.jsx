
import { useMemo, useState } from "react";
import {
  Star,
  MessageSquareText,
  Pencil,
  Trash2,
  Send,
  MessageCircle,
  BadgeCheck,
} from "lucide-react";

import "../styles/customer-reviews.css";

function getAppointmentDate(booking) {
  if (!booking.date || !booking.time) return null;

  const [year, month, day] = booking.date.split("-").map(Number);
  const [hours, minutes] = booking.time.split(":").map(Number);

  return new Date(year, month - 1, day, hours, minutes);
}

function formatReviewDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StarRating({ rating, onChange, interactive = false }) {
  return (
    <div
      className={`review-stars ${
        interactive ? "review-stars-interactive" : ""
      }`}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className={`review-star ${
            star <= rating ? "review-star-active" : ""
          }`}
          onClick={() => interactive && onChange(star)}
          disabled={!interactive}
          aria-label={`Rate ${star} out of 5`}
          aria-pressed={interactive ? rating === star : undefined}
        >
          <Star
            size={interactive ? 27 : 16}
            fill={star <= rating ? "currentColor" : "none"}
          />
        </button>
      ))}
    </div>
  );
}

export default function ReviewSection({
  bookings = [],
  reviews = [],
  onSaveReview,
  onDeleteReview,
}) {
  const [editingReference, setEditingReference] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("");

  // Only completed appointments are eligible for reviews.
  const eligibleBookings = useMemo(() => {
    return bookings
      .filter((booking) => booking.status === "completed")
      .sort((a, b) => {
        const dateA = getAppointmentDate(a)?.getTime() || 0;
        const dateB = getAppointmentDate(b)?.getTime() || 0;

        return dateB - dateA;
      });
  }, [bookings]);

  const reviewMap = useMemo(
    () =>
      new Map(
        reviews.map((review) => [
          review.bookingReference,
          review,
        ])
      ),
    [reviews]
  );

  const averageRating = useMemo(() => {
    if (!reviews.length) return 0;

    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating || 0),
      0
    );

    return total / reviews.length;
  }, [reviews]);

  function startReview(booking) {
    const existingReview = reviewMap.get(booking.reference);

    setEditingReference(booking.reference);
    setRating(existingReview?.rating || 5);
    setComment(existingReview?.comment || "");
    setFeedback("");
    setFeedbackType("");
  }

  function cancelReview() {
    setEditingReference(null);
    setRating(5);
    setComment("");
    setFeedback("");
    setFeedbackType("");
  }

  function handleSubmit(event, booking) {
    event.preventDefault();

    if (!comment.trim()) {
      setFeedback("Please write a few words about your experience.");
      setFeedbackType("error");
      return;
    }

    if (comment.trim().length > 500) {
      setFeedback("Your review must be 500 characters or fewer.");
      setFeedbackType("error");
      return;
    }

    const saved = onSaveReview?.({
      bookingReference: booking.reference,
      rating,
      comment: comment.trim(),
    });

    if (saved) {
      setEditingReference(null);
      setRating(5);
      setComment("");
      setFeedback("");
      setFeedbackType("");
    } else {
      setFeedback("We couldn't save your review. Please try again.");
      setFeedbackType("error");
    }
  }

  function handleDelete(review) {
    onDeleteReview?.(review.id);
  }

  return (
    <section className="customer-reviews-section">
      <div className="customer-reviews-heading">
        <div>
          <span className="home-section-eyebrow">
            YOUR FEEDBACK MATTERS
          </span>

          <h2>Customer reviews</h2>

          <p>
            Share your experience and help us make every repair better.
          </p>
        </div>

        <div className="customer-reviews-heading-icon">
          <MessageSquareText size={23} />
        </div>
      </div>

      <div className="reviews-overview">
        <div className="reviews-average">
          <strong>
            {reviews.length ? averageRating.toFixed(1) : "—"}
          </strong>

          <div>
            <StarRating
              rating={Math.round(averageRating)}
            />

            <span>
              {reviews.length}{" "}
              {reviews.length === 1 ? "review" : "reviews"}
            </span>
          </div>
        </div>

        <p>
          Every review helps us improve our service experience.
        </p>
      </div>

      {eligibleBookings.length === 0 ? (
        <div className="reviews-empty">
          <div className="reviews-empty-icon">
            <MessageCircle size={25} />
          </div>

          <strong>No completed appointments to review yet</strong>

          <p>
            Once your appointment has passed, mark it as completed
            in your booking history. You can then share your
            experience here.
          </p>
        </div>
      ) : (
        <div className="review-booking-list">
          {eligibleBookings.map((booking) => {
            const existingReview = reviewMap.get(booking.reference);
            const isEditing =
              editingReference === booking.reference;

            return (
              <article
                className="review-booking-card"
                key={booking.reference}
              >
                <div className="review-booking-top">
                  <div className="review-booking-service-icon">
                    <MessageSquareText size={20} />
                  </div>

                  <div className="review-booking-details">
                    <strong>{booking.serviceName}</strong>

                    <span>
                      {formatReviewDate(
                        getAppointmentDate(booking)
                      )}
                    </span>

                    <small>{booking.reference}</small>
                  </div>

                  <span className="review-submitted-label">
                    <BadgeCheck size={14} />
                    {existingReview ? "Reviewed" : "Completed"}
                  </span>
                </div>

                {isEditing ? (
                  <form
                    className="review-editor"
                    onSubmit={(event) =>
                      handleSubmit(event, booking)
                    }
                  >
                    <label className="review-form-label">
                      Your rating
                    </label>

                    <StarRating
                      rating={rating}
                      onChange={setRating}
                      interactive
                    />

                    <label
                      className="review-form-label"
                      htmlFor={`review-comment-${booking.reference}`}
                    >
                      Tell us about your experience
                    </label>

                    <textarea
                      id={`review-comment-${booking.reference}`}
                      value={comment}
                      onChange={(event) =>
                        setComment(event.target.value)
                      }
                      placeholder="What went well? How was the service?"
                      maxLength={500}
                      rows={4}
                    />

                    <div className="review-character-count">
                      {comment.length}/500 characters
                    </div>

                    {feedback && (
                      <p className={`review-feedback ${feedbackType}`}>
                        {feedback}
                      </p>
                    )}

                    <div className="review-editor-actions">
                      <button
                        type="button"
                        className="review-cancel-button"
                        onClick={cancelReview}
                      >
                        Cancel
                      </button>

                      <button
                        type="submit"
                        className="review-submit-button"
                      >
                        <Send size={15} />
                        {existingReview
                          ? "Update review"
                          : "Submit review"}
                      </button>
                    </div>
                  </form>
                ) : existingReview ? (
                  <div className="review-submitted-content">
                    <StarRating rating={existingReview.rating} />

                    <p>{existingReview.comment}</p>

                    <div className="review-submitted-footer">
                      <span>
                        {existingReview.updatedAt
                          ? "Updated"
                          : "Submitted"}{" "}
                        {formatReviewDate(
                          existingReview.updatedAt ||
                            existingReview.createdAt
                        )}
                      </span>

                      <div>
                        <button
                          type="button"
                          onClick={() => startReview(booking)}
                          aria-label="Edit review"
                        >
                          <Pencil size={15} />
                          Edit
                        </button>

                        <button
                          type="button"
                          className="review-delete-button"
                          onClick={() => handleDelete(existingReview)}
                          aria-label="Delete review"
                        >
                          <Trash2 size={15} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="review-invite">
                    <p>
                      How was your {booking.serviceName.toLowerCase()}?
                      We'd love to hear from you.
                    </p>

                    <button
                      type="button"
                      className="review-start-button"
                      onClick={() => startReview(booking)}
                    >
                      <Star size={16} />
                      Write a review
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <p className="reviews-demo-note">
        Reviews are saved in this browser for demonstration purposes.
      </p>
    </section>
  );
}

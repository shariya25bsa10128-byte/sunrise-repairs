
import { Link } from "react-router-dom";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="container booking-page-placeholder">
      <div className="booking-placeholder-icon">
        <SearchX size={34} />
      </div>

      <h1>Page not found</h1>

      <p>
        The page you're looking for doesn't exist.
      </p>

      <Link to="/" className="home-primary-button">
        <ArrowLeft size={17} />
        Back to Home
      </Link>
    </main>
  );
}

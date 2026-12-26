import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ShieldCheck,
  Clock3,
  Wind,
  Refrigerator,
  WashingMachine,
  Droplets,
  CalendarDays,
  CheckCircle2,
  Sparkles,
  Star,
  ChevronDown,
  CircleHelp,
  Wallet,
  CalendarCheck,
  Headphones,
} from "lucide-react";

import "../styles/home-page.css";
import "../styles/home-page-enhancements.css";
import "../styles/home-page-image.css";

const services = [
  {
    id: "ac",
    name: "AC Repair",
    description: "Cooling problems, servicing and maintenance.",
    price: 499,
    icon: Wind,
  },
  {
    id: "fridge",
    name: "Fridge Repair",
    description: "Cooling issues and refrigerator repairs.",
    price: 399,
    icon: Refrigerator,
  },
  {
    id: "wm",
    name: "Washing Machine",
    description: "Drum, drainage and washing problems.",
    price: 449,
    icon: WashingMachine,
  },
  {
    id: "geyser",
    name: "Geyser Repair",
    description: "Heating issues and water heater service.",
    price: 349,
    icon: Droplets,
  },
];

const benefits = [
  {
    icon: CalendarDays,
    title: "Easy scheduling",
    description: "Choose a convenient date and appointment slot.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent pricing",
    description: "Review service charges and visit fees before booking.",
  },
  {
    icon: Clock3,
    title: "Simple experience",
    description: "Book your home repair in just a few steps.",
  },
];

const highlights = [
  {
    icon: CalendarCheck,
    value: "4",
    label: "Appointment dates",
    description: "Dates included in the demo schedule.",
  },
  {
    icon: Wallet,
    value: "₹199",
    label: "Visit fee",
    description: "A clearly displayed visit charge.",
  },
  {
    icon: Headphones,
    value: "4",
    label: "Service categories",
    description: "Essential home appliances covered.",
  },
];

const testimonials = [
  {
    name: "Aarav Sharma",
    initials: "AS",
    service: "AC Repair",
    quote:
      "The booking process was simple. I could select my appliance and preferred appointment without any confusion.",
  },
  {
    name: "Priya Mehta",
    initials: "PM",
    service: "Fridge Repair",
    quote:
      "I liked being able to see the estimated charges before confirming my appointment. Everything was easy to understand.",
  },
  {
    name: "Rohan Verma",
    initials: "RV",
    service: "Washing Machine",
    quote:
      "The appointment selection was straightforward, and the booking summary made the whole process feel organized.",
  },
];

const faqs = [
  {
    question: "Which appliances can I book a repair for?",
    answer:
      "You can currently book services for air conditioners, refrigerators, washing machines and geysers.",
  },
  {
    question: "How much does a service visit cost?",
    answer:
      "A visit fee of ₹199 is added to the selected appliance repair price. Your estimated total is displayed before confirmation.",
  },
  {
    question: "Can I choose my appointment time?",
    answer:
      "Yes. Choose an available date and then select one of the available appointment slots shown on the booking page.",
  },
  {
    question: "What happens if a slot becomes unavailable?",
    answer:
      "The booking flow checks slot availability again before confirmation. If a selected slot becomes unavailable in this demo, you'll be asked to choose another one.",
  },
  {
    question: "Where can I see my previous bookings?",
    answer:
      "Open the My Bookings page from the navigation bar. Your demo booking history is saved in your browser.",
  },
  {
    question: "Do I need to pay online to book?",
    answer:
      "No online payment is required in this demo. The booking summary displays estimated charges before you confirm.",
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="home-hero container">
        <div className="home-hero-content">
          <span className="home-eyebrow">
            <Sparkles size={15} />
            YOUR HOME, OUR PRIORITY
          </span>

          <h1>
            A happier home
            <br />
            starts with <span>better repairs.</span>
          </h1>

          <p>
            From air conditioners to everyday appliances,
            book your home repair service with a simple,
            transparent and convenient experience.
          </p>

          <div className="home-hero-actions">
            <Link to="/booking" className="home-primary-button">
              Book a Service
              <ArrowRight size={18} />
            </Link>

            <a href="#home-services" className="home-secondary-button">
              Explore Services
            </a>
          </div>

          <div className="home-trust-points">
            <span>
              <CheckCircle2 size={15} />
              Easy booking
            </span>

            <span>
              <CheckCircle2 size={15} />
              Clear pricing
            </span>

            <span>
              <CheckCircle2 size={15} />
              Flexible slots
            </span>
          </div>
        </div>

        {/* Real homepage hero image */}
        <div className="home-hero-image-wrap">
          <img
            src="/images/sunrise-hero.png"
            alt="Modern home interior featuring air conditioning, refrigerator, washing machine and geyser"
            className="home-hero-photo"
          />
        </div>
      </section>

      {/* Service highlights */}
      <section className="home-highlights-section">
        <div className="container home-highlights-grid">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <article className="home-highlight-card" key={item.label}>
                <div className="home-highlight-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <strong>{item.value}</strong>
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Services */}
      <section
        className="home-services-section"
        id="home-services"
      >
        <div className="container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">
              WHAT WE CAN HELP WITH
            </span>

            <h2>Services for your everyday needs.</h2>

            <p>
              Choose the appliance that needs attention.
              We'll help you schedule a repair.
            </p>
          </div>

          <div className="home-service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  to={`/booking?service=${service.id}`}
                  key={service.id}
                  className="home-service-card"
                  aria-label={`Book ${service.name}`}
                >
                  <div className="home-service-icon">
                    <Icon size={25} strokeWidth={1.8} />
                  </div>

                  <h3>{service.name}</h3>

                  <p>{service.description}</p>

                  <div className="home-service-bottom">
                    <span>From ₹{service.price}</span>
                    <ArrowRight size={18} />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="home-service-note">
            <ShieldCheck size={16} />
            <span>
              A ₹199 visit fee applies to each booking.
              Final estimated charges are shown before confirmation.
            </span>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="home-benefits-section">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">
              WHY SUNRISE REPAIRS
            </span>

            <h2>Repair booking, without the hassle.</h2>

            <p>
              A straightforward experience designed
              around your convenience.
            </p>
          </div>

          <div className="home-benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  className="home-benefit-card"
                  key={benefit.title}
                >
                  <div className="home-benefit-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-testimonials-section">
        <div className="container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">
              CUSTOMER EXPERIENCES
            </span>

            <h2>A simple experience matters.</h2>

            <p>
              Sample customer feedback showing the kind of
              experience Sunrise Repairs aims to provide.
            </p>
          </div>

          <div className="home-testimonials-grid">
            {testimonials.map((testimonial) => (
              <article
                className="home-testimonial-card"
                key={testimonial.initials}
              >
                <div
                  className="home-testimonial-stars"
                  aria-label="Sample five-star rating"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill="currentColor"
                    />
                  ))}
                </div>

                <p className="home-testimonial-quote">
                  "{testimonial.quote}"
                </p>

                <div className="home-testimonial-person">
                  <div className="home-testimonial-avatar">
                    {testimonial.initials}
                  </div>

                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.service}</span>
                  </div>
                </div>

                <span className="home-testimonial-demo">
                  Sample testimonial
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="home-faq-section">
        <div className="container home-faq-layout">
          <div className="home-faq-intro">
            <div className="home-faq-icon">
              <CircleHelp size={30} />
            </div>

            <span className="home-section-eyebrow">
              NEED SOME HELP?
            </span>

            <h2>Frequently asked questions.</h2>

            <p>
              Find answers about our services, appointment
              scheduling, pricing and bookings.
            </p>

            <Link to="/booking" className="home-faq-link">
              Have a service in mind?
              <span>
                Book now <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <div className="home-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <article
                  className={`home-faq-item ${isOpen ? "faq-open" : ""}`}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="home-faq-question"
                    onClick={() =>
                      setOpenFaq(isOpen ? -1 : index)
                    }
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>

                    <ChevronDown
                      size={19}
                      className="home-faq-chevron"
                    />
                  </button>

                  {isOpen && (
                    <div className="home-faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="home-cta-section container">
        <div className="home-cta-content">
          <span>LET'S GET YOUR HOME BACK ON TRACK</span>

          <h2>Ready to book your repair?</h2>

          <p>
            Pick your service, select a convenient appointment
            and you're ready to go.
          </p>

          <Link to="/booking" className="home-cta-button">
            Start Your Booking
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
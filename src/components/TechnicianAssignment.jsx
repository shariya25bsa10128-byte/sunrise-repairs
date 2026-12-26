import {
  UserRound,
  ShieldCheck,
  Star,
  BriefcaseBusiness,
  MapPin,
  CalendarCheck,
  Clock3,
  Wrench,
} from "lucide-react";

import "../styles/technician-assignment.css";

const technicians = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Senior Appliance Technician",
    experience: "5+ years",
    rating: "4.9",
    initials: "RS",
    specialty: "AC & refrigerator repairs",
    color: "blue",
  },
  {
    id: 2,
    name: "Amit Verma",
    role: "Home Appliance Specialist",
    experience: "4+ years",
    rating: "4.8",
    initials: "AV",
    specialty: "Washing machines & geysers",
    color: "purple",
  },
  {
    id: 3,
    name: "Vikram Singh",
    role: "Senior Service Technician",
    experience: "6+ years",
    rating: "4.9",
    initials: "VS",
    specialty: "General appliance repairs",
    color: "green",
  },
];

function getTechnician(booking) {
  const reference = String(booking.reference || booking.id || "");

  const index = reference
    .split("")
    .reduce((total, character) => total + character.charCodeAt(0), 0);

  return technicians[index % technicians.length];
}

function getServiceStatus(booking) {
  if (booking.status === "completed") {
    return {
      label: "Service completed",
      description: "Your repair appointment has been marked completed.",
      className: "technician-status-completed",
    };
  }

  return {
    label: "Visit scheduled",
    description: "Your technician assignment is part of this demonstration.",
    className: "technician-status-scheduled",
  };
}

export default function TechnicianAssignment({ booking }) {
  if (!booking || booking.status === "cancelled") {
    return null;
  }

  const technician = getTechnician(booking);
  const status = getServiceStatus(booking);

  return (
    <section
      className="technician-assignment"
      aria-label="Technician assignment"
    >
      <div className="technician-assignment-heading">
        <div className="technician-heading-icon">
          <Wrench size={19} />
        </div>

        <div>
          <h4>Technician details</h4>
          <p>Meet your assigned service professional</p>
        </div>
      </div>

      <div className="technician-profile">
        <div
          className={`technician-avatar technician-avatar-${technician.color}`}
        >
          {technician.initials}
        </div>

        <div className="technician-profile-info">
          <div className="technician-name-row">
            <h5>{technician.name}</h5>
            <ShieldCheck size={16} />
          </div>

          <p>{technician.role}</p>

          <div className="technician-rating">
            <Star size={13} fill="currentColor" />
            <strong>{technician.rating}</strong>
            <span>Demo rating</span>
          </div>
        </div>
      </div>

      <div className="technician-status-card">
        <div className={`technician-status-indicator ${status.className}`}>
          <span />
          <strong>{status.label}</strong>
        </div>

        <p>{status.description}</p>
      </div>

      <div className="technician-information-grid">
        <div className="technician-information-item">
          <BriefcaseBusiness size={16} />

          <div>
            <span>Experience</span>
            <strong>{technician.experience}</strong>
          </div>
        </div>

        <div className="technician-information-item">
          <Wrench size={16} />

          <div>
            <span>Specialization</span>
            <strong>{technician.specialty}</strong>
          </div>
        </div>

        <div className="technician-information-item">
          <MapPin size={16} />

          <div>
            <span>Visit type</span>
            <strong>Home visit</strong>
          </div>
        </div>

        <div className="technician-information-item">
          <CalendarCheck size={16} />

          <div>
            <span>Appointment</span>
            <strong>{booking.date || "Not specified"}</strong>
          </div>
        </div>
      </div>

      <div className="technician-demo-note">
        <UserRound size={15} />

        <span>
          Sample technician profile for demonstration. No real technician
          has been assigned.
        </span>
      </div>
    </section>
  );
}
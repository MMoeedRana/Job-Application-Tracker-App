import React from "react";
import { Link } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaExternalLinkAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import StatusBadge from "./StatusBadge";
import { format } from "date-fns";

const ApplicationCard = ({ application, onDelete }) => {
  const {
    id,
    company_name,
    position,
    job_description,
    application_date,
    status,
    salary_range,
    contact_person,
    contact_email,
    contact_phone,
    job_portal,
    application_link,
    notes,
  } = application;

  return (
    <div className="card fade-in">
      <div className="card-header">
        <div>
          <h2>{position}</h2>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>
            {company_name}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>
      <div className="card-body">
        <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
          Applied: {format(new Date(application_date), "MMM dd, yyyy")}
        </p>
        {salary_range && (
          <p style={{ color: "var(--secondary-color)", fontWeight: 600 }}>
            {salary_range}
          </p>
        )}
        {job_description && (
          <>
            <h3 style={{ fontSize: "1rem", marginTop: "1rem" }}>
              Description:
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem" }}>
              {job_description.substring(0, 150)}
              {job_description.length > 150 && "..."}
            </p>
          </>
        )}
        {(contact_person || contact_email || contact_phone) && (
          <div
            style={{
              marginTop: "1rem",
              padding: "1rem",
              background: "var(--light-color)",
              borderRadius: "0.5rem",
            }}
          >
            <h3 style={{ fontSize: "0.875rem", marginBottom: "0.5rem" }}>
              Contact:
            </h3>
            {contact_person && (
              <p>
                <strong>{contact_person}</strong>
              </p>
            )}
            {contact_email && (
              <p
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <FaEnvelope size={12} />
                <a href={`mailto:${contact_email}`}>{contact_email}</a>
              </p>
            )}
            {contact_phone && (
              <p
                style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}
              >
                <FaPhone size={12} />
                <a href={`tel:${contact_phone}`}>{contact_phone}</a>
              </p>
            )}
          </div>
        )}
        {job_portal && (
          <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>
            Via: {job_portal}
          </p>
        )}
        {notes && (
          <>
            <h3 style={{ fontSize: "0.875rem", marginTop: "1rem" }}>Notes:</h3>
            <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)" }}>
              {notes}
            </p>
          </>
        )}
      </div>
      <div className="card-footer">
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}
        >
          {application_link && (
            <a
              href={application_link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FaExternalLinkAlt />
            </a>
          )}
          <Link to={`/edit/${id}`} className="btn btn-primary" style={{ textDecoration: 'none' }}>
            <FaEdit /> Edit
          </Link>
          <button
            onClick={() => onDelete(id, `${position} at ${company_name}`)}
            className="btn btn-danger"
          >
            <FaTrash /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApplicationCard;

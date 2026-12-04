import { useEffect, useRef, useState } from "react";
import "./Contact.css";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
  FaPaperPlane,
  FaArrowUpRightFromSquare,
  FaCircleCheck,
  FaCircleExclamation,
} from "react-icons/fa6";

const CONTACT_CARD_VIDEO_SRC = "/contact-card-bg.mp4";
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || "";
const EMAIL_ADDRESS = "larvianankani11@gmail.com";

const CONTACT_DETAILS = [
  {
    id: "email",
    label: "Email",
    value: EMAIL_ADDRESS,
    href: `mailto:${EMAIL_ADDRESS}`,
    Icon: FaEnvelope,
    external: false,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/larvianankani7",
    href: "https://github.com/larvianankani7",
    Icon: FaGithub,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/larvia05",
    href: "https://linkedin.com/in/larvia05",
    Icon: FaLinkedin,
    external: true,
  },
  {
    id: "location",
    label: "Location",
    value: "Indore, Madhya Pradesh, India",
    Icon: FaLocationDot,
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function CardVideoBackground() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    video.muted = true;
    video.defaultMuted = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      video.pause();
      return undefined;
    }

    const attemptPlay = () => {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      attemptPlay();
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            attemptPlay();
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "120px 0px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        className="contact-card-video"
        src={CONTACT_CARD_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="contact-card-overlay" aria-hidden="true" />
    </>
  );
}

function validateForm(values) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedSubject = values.subject.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.name = "Please enter your name.";
  }

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!trimmedSubject) {
    errors.subject = "Please enter a subject.";
  }

  if (!trimmedMessage) {
    errors.message = "Please enter your message.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status.type !== "idle") {
      setStatus({ type: "idle", message: "" });
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before submitting.",
      });
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus({
        type: "error",
        message:
          "Direct form submission is not yet connected to a backend or email service (configure VITE_CONTACT_ENDPOINT). Please reach out directly via email below.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setFormData(INITIAL_FORM);
      setFieldErrors({});
      setStatus({
        type: "success",
        message: "Thank you! Your message has been sent successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to send your message right now. Please try again later or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    formData.subject.trim() || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    formData.message.trim()
      ? `From: ${formData.name.trim()} (${formData.email.trim()})\n\n${formData.message.trim()}`
      : ""
  )}`;

  return (
    <section className="contact" id="contact">
      <h2 className="contact-page-title">Let&apos;s Work Together</h2>

      <div className="contact-container">
        <div className="contact-card contact-left">
          <CardVideoBackground />

          <div className="contact-card-inner">
            <span className="contact-card-eyebrow">Get in Touch</span>

            <h3 className="contact-person-name">Larvia Nankani</h3>

            <p className="contact-role">
              Java Spring Boot | MERN Stack Developer
            </p>

            <p className="contact-intro">
              Open to full-stack development opportunities, software engineering
              collaborations, and impactful technical projects. Feel free to
              connect directly through any of the channels below.
            </p>

            <div className="contact-info-list">
              {CONTACT_DETAILS.map((item) => {
                const Icon = item.Icon;

                if (item.href) {
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="contact-info-item contact-info-link"
                    >
                      <span className="contact-info-icon" aria-hidden="true">
                        <Icon />
                      </span>
                      <span className="contact-info-text">
                        <span className="contact-info-label">{item.label}</span>
                        <span className="contact-info-value">{item.value}</span>
                      </span>
                      {item.external && (
                        <FaArrowUpRightFromSquare
                          className="contact-info-arrow"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  );
                }

                return (
                  <div key={item.id} className="contact-info-item">
                    <span className="contact-info-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="contact-info-text">
                      <span className="contact-info-label">{item.label}</span>
                      <span className="contact-info-value">{item.value}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="contact-card contact-right">
          <CardVideoBackground />

          <div className="contact-card-inner">
            <span className="contact-card-eyebrow">Direct Message</span>
            <h3 className="contact-form-title">Send Me a Message</h3>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={
                    fieldErrors.name ? "contact-name-error" : undefined
                  }
                  required
                />
                {fieldErrors.name && (
                  <span id="contact-name-error" className="contact-field-error">
                    {fieldErrors.name}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={
                    fieldErrors.email ? "contact-email-error" : undefined
                  }
                  required
                />
                {fieldErrors.email && (
                  <span
                    id="contact-email-error"
                    className="contact-field-error"
                  >
                    {fieldErrors.email}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Opportunity, collaboration, or project inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={
                    fieldErrors.subject ? "contact-subject-error" : undefined
                  }
                  required
                />
                {fieldErrors.subject && (
                  <span
                    id="contact-subject-error"
                    className="contact-field-error"
                  >
                    {fieldErrors.subject}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? "contact-message-error" : undefined
                  }
                  required
                />
                {fieldErrors.message && (
                  <span
                    id="contact-message-error"
                    className="contact-field-error"
                  >
                    {fieldErrors.message}
                  </span>
                )}
              </div>

              {status.type !== "idle" && (
                <div
                  className={`contact-status contact-status--${status.type}`}
                  role="alert"
                >
                  {status.type === "success" ? (
                    <FaCircleCheck aria-hidden="true" />
                  ) : (
                    <FaCircleExclamation aria-hidden="true" />
                  )}
                  <div className="contact-status-body">
                    <p>{status.message}</p>
                    {status.type === "error" && !CONTACT_ENDPOINT && (
                      <a
                        href={mailtoFallbackHref}
                        className="contact-status-mailto"
                      >
                        Email {EMAIL_ADDRESS} directly
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="contact-submit-btn primary-btn"
                disabled={isSubmitting}
              >
                <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                <FaPaperPlane aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Contact };

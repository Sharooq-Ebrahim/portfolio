import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
export function Contact() {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
    timer.current = setTimeout(() => setStatus("idle"), 3500);
  }
  return (
    <section
      id="contact"
      className="section page-shell contact-section"
      aria-labelledby="contact-title"
    >
      <Reveal>
        <p className="intro-label">Have something in mind?</p>
        <h2 id="contact-title">Let’s talk</h2>
        <p>
          For an opportunity, a collaboration, or a conversation about software.
        </p>
        <div className="email-row">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <button
            className="copy-button"
            onClick={copyEmail}
            aria-label={
              status === "copied" ? "Email copied" : "Copy email address"
            }
          >
            {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
        <p className="copy-feedback" role="status">
          {status === "copied"
            ? "Email copied to clipboard."
            : status === "error"
              ? "Please select the address or use the email link."
              : ""}
        </p>
        <div className="contact-socials">
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-link"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a className="text-link" href={profile.resume} download>
            Resume PDF
          </a>
        </div>
      </Reveal>
    </section>
  );
}

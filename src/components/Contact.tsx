"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const contactLinks = [
  {
    icon: "/images/logos/linkedin.svg",
    href: profile.linkedin,
    label: "LinkedIn",
  },
  {
    icon: "/images/logos/email2.svg",
    href: `mailto:${profile.email}`,
    label: "Email",
  },
  {
    icon: "/images/logos/github.svg",
    href: profile.github,
    label: "GitHub",
  },
];

export default function Contact() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            contactLinks.forEach((_, index) => {
              window.setTimeout(() => {
                setVisibleItems((prev) =>
                  prev.includes(index) ? prev : [...prev, index]
                );
              }, (index + 1) * 300);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const el = document.getElementById("contact-item-id");
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="slide-section" id="section-contact">
      <div className="section-contact-title">Let&apos;s Connect</div>
      <p className="section-contact-email">{profile.email}</p>
      <div className="section-contact-container" id="contact-item-id">
        {contactLinks.map((link, index) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("mailto:") ? undefined : "_blank"}
            rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
            className={`section-contact-item ${visibleItems.includes(index) ? "items-contact" : ""}`}
            aria-label={link.label}
          >
            <img src={link.icon} alt="" />
          </a>
        ))}
      </div>
    </section>
  );
}

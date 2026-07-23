"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/portfolio";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export default function TopNav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <section id="top-nav" className={`top-nav ${scrolled ? "top-nav-color" : ""}`}>
      <div>
        <a href="#home" onClick={closeMenu}>
          <span className="logo-name-a">{profile.firstName}</span>{" "}
          <span className="logo-name-b">{profile.lastName}</span>
        </a>
      </div>
      <input
        id="menu-toggle"
        type="checkbox"
        checked={menuOpen}
        onChange={(e) => setMenuOpen(e.target.checked)}
      />
      <label className="menu-button-container" htmlFor="menu-toggle">
        <div className="menu-button" />
      </label>
      <ul className="menu">
        {navLinks.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

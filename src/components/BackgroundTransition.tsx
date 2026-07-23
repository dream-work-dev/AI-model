"use client";

import { useEffect, useState } from "react";
import { sectionBackgrounds } from "@/data/portfolio";

export default function BackgroundTransition() {
  const [background, setBackground] = useState(sectionBackgrounds[0].background);

  useEffect(() => {
    const updateBackground = () => {
      let current = sectionBackgrounds[0];
      let minDist = Infinity;

      sectionBackgrounds.forEach((section) => {
        const el = document.getElementById(section.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dist = Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2);
        if (dist < minDist) {
          minDist = dist;
          current = section;
        }
      });

      setBackground(current.background);
    };

    updateBackground();
    window.addEventListener("scroll", updateBackground);
    window.addEventListener("resize", updateBackground);
    return () => {
      window.removeEventListener("scroll", updateBackground);
      window.removeEventListener("resize", updateBackground);
    };
  }, []);

  return (
    <div
      className="background-transition"
      id="background-transition"
      style={{ background }}
    />
  );
}

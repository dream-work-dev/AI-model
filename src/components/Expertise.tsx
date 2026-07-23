"use client";

import { useEffect, useState } from "react";
import { expertiseCategories } from "@/data/portfolio";

function SkillIcon({ name, logo }: { name: string; logo?: string }) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div className="skill-placeholder" aria-hidden="true">
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <img
      src={`/images/logos/${logo}.svg`}
      alt=""
      onError={() => setFailed(true)}
    />
  );
}

export default function Expertise() {
  const [activeTab, setActiveTab] = useState(0);
  const [visibleFrames, setVisibleFrames] = useState<number[]>([]);

  useEffect(() => {
    setVisibleFrames([]);
    const timers = expertiseCategories[activeTab].skills.map((_, index) =>
      window.setTimeout(() => {
        setVisibleFrames((prev) => [...prev, index]);
      }, (index + 1) * 180)
    );
    return () => timers.forEach(clearTimeout);
  }, [activeTab]);

  return (
    <section className="slide-section" id="section-expertise">
      <div className="section-expertise-container">
        <div className="section-expertise-tabs">
          {expertiseCategories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              className={`section-expertise-tab-name ${activeTab === index ? "active-tab" : ""}`}
              onClick={() => setActiveTab(index)}
              aria-pressed={activeTab === index}
            >
              <img src={`/images/icons/${category.icon}.svg`} alt="" />
              <span>{category.label}</span>
            </button>
          ))}
        </div>
        <div className="section-expertise-contents">
          {expertiseCategories.map((category, tabIndex) => (
            <div
              key={category.id}
              className={`section-expertise-content-desc ${
                activeTab === tabIndex
                  ? "section-expertise-content-desc-visible"
                  : "section-expertise-content-desc-hidden"
              }`}
            >
              {category.skills.map((skill, skillIndex) => (
                <div
                  key={skill.name}
                  className={`section-expertise-content-frame ${
                    activeTab === tabIndex && visibleFrames.includes(skillIndex)
                      ? "section-expertise-content-frame-visible"
                      : ""
                  }`}
                >
                  <SkillIcon name={skill.name} logo={skill.logo} />
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

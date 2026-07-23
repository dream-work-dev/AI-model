import { profile } from "@/data/portfolio";

export default function About() {
  return (
    <section className="slide-section" id="section-about">
      <div className="section-about-container">
        <div className="section-about-photo" aria-hidden="true" />
        <div className="section-about-text">
          <h2>About me</h2>
          <p>
            I&apos;m {profile.name}, a {profile.title.toLowerCase()} based in{" "}
            {profile.location}.
          </p>
          <p>{profile.summary}</p>
          <p>
            <strong>{profile.education.degree}</strong>, {profile.education.school} (
            {profile.education.period}) — {profile.education.location}
          </p>
        </div>
      </div>
    </section>
  );
}

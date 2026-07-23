import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="slide-section" id="section-home">
      <div className="section-home-title">
        <div className="section-home-letters">
          <span className="section-home-script">$./welcome</span>
          <br />
          <h1 className="section-home-text">
            Hi, I&apos;m {profile.firstName}
            <br />
            {profile.title}
          </h1>
        </div>
        <div className="section-home-banner">
          <video autoPlay loop muted playsInline>
            <source src="/images/robo.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
}

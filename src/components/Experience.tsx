import { experiences } from "@/data/portfolio";

export default function Experience() {
  return (
    <section className="slide-section section-experience-highlight" id="section-experience">
      <div className="section-experience-title">Experience</div>
      <div className="section-experience-cards">
        {experiences.map((job) => (
          <article key={job.id} className="experience-card">
            <header className="experience-card-header">
              <div className="experience-card-icon">
                <img src="/images/icons/job.svg" alt="" />
              </div>
              <div className="experience-card-meta">
                <h3>
                  <span className="year">{job.period}</span> | {job.role}
                </h3>
                <p className="experience-company">
                  {job.company} · {job.location}
                </p>
              </div>
            </header>
            <p className="experience-description">{job.description}</p>
            <ul className="experience-achievements">
              {job.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
            <div className="experience-tech">
              {job.technologies.map((tech) => (
                <span key={tech} className="badge">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

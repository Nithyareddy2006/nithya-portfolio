import { ShieldCheck, LineChart, ListChecks, Clock } from 'lucide-react';
import { CONTENT } from '../data/content';
import './Projects.css';

const ICONS = {
  scamshield: ShieldCheck,
  trading: LineChart,
  taskplanner: ListChecks,
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>

      <div className="container projects-grid">
        {CONTENT.projects.map((project) => {
          const Icon = ICONS[project.id] ?? ListChecks;
          const inProgress = project.status === 'IN PROGRESS';
          return (
            <article
              key={project.id}
              className={`card project-card ${inProgress ? 'in-progress' : ''}`}
            >
              <div className="project-top">
                <span className="project-icon">
                  <Icon size={24} />
                </span>
                <span className={`project-badge ${inProgress ? 'badge-warning' : 'badge-done'}`}>
                  {inProgress && <Clock size={13} />}
                  {project.status}
                </span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-category">{project.category}</p>
              <p className="project-desc">{project.description}</p>

              {project.note && <p className="project-note">{project.note}</p>}

              <ul className="project-tech">
                {project.tech.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

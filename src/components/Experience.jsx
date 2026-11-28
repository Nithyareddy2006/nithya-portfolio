import { Briefcase, Rocket } from 'lucide-react';
import { CONTENT } from '../data/content';
import './Experience.css';

const ICONS = [Rocket, Briefcase];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>

      <div className="container timeline">
        {CONTENT.experience.map((exp, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div key={exp.title} className="timeline-item">
              <span className="timeline-marker">
                <Icon size={18} />
              </span>
              <div className="card timeline-card">
                <span className="timeline-type">{exp.type}</span>
                <h3>{exp.title}</h3>
                <p className="timeline-org">{exp.org}</p>
                <p className="timeline-desc">{exp.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

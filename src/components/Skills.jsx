import { CONTENT } from '../data/content';
import { Code2, Layout, Database, Wrench, Brain } from 'lucide-react';
import './Skills.css';

const ICONS = {
  Programming: Code2,
  Frontend: Layout,
  Database: Database,
  Tools: Wrench,
  'AI/ML': Brain,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Technical Skills</h2>

      <div className="container skills-grid">
        {Object.entries(CONTENT.skills).map(([category, items]) => {
          const Icon = ICONS[category] ?? Code2;
          return (
            <article key={category} className="card skill-card">
              <div className="skill-head">
                <span className="skill-icon">
                  <Icon size={20} />
                </span>
                <h3>{category}</h3>
              </div>
              <ul className="skill-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

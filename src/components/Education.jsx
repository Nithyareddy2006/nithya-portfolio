import { CONTENT } from '../data/content';
import { BookOpen } from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>

      <div className="container education-grid">
        {CONTENT.education.map((edu) => (
          <article key={edu.institution} className="card education-card">
            <span className="edu-icon"><BookOpen size={20} /></span>
            <div className="edu-content">
              <h3>{edu.degree}</h3>
              <p className="edu-org">{edu.institution}</p>
              <div className="edu-meta">
                <span>{edu.period}</span>
                <span className="edu-mark">{edu.mark}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

import { CONTENT } from '../data/content';
import { Award } from 'lucide-react';
import './Certifications.css';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <h2 className="section-title">Certifications</h2>
      <div className="container cert-grid">
        {CONTENT.certifications.map((cert, i) => (
          <div key={i} className="card cert-card">
            <Award size={20} />
            <span>{cert}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

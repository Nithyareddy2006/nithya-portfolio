import { Download, Mail, ArrowRight, MapPin } from 'lucide-react';
import { CONTENT } from '../data/content';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grid">
        <div className="hero-text">
          <span className="hero-badge">
            <span className="dot" /> Available for 2027 placements
          </span>
          <h1 className="hero-name">
            Hi, I'm <span>{CONTENT.name}</span>
          </h1>
          <h2 className="hero-role">{CONTENT.title}</h2>
          <p className="hero-intro">
            Designing and building AI-powered tools and full-stack web applications.
            Currently pursuing my degree at {CONTENT.college} with a CGPA of {CONTENT.cgpa}.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-outline">
              <Mail size={18} /> Contact Me
            </a>
            <a href="/resume.pdf" download className="btn btn-ghost">
              <Download size={18} /> Download Resume
            </a>
          </div>
          <div className="hero-meta">
            <span><MapPin size={15} /> India</span>
            <span>B.Tech CSE · {CONTENT.gradYear}</span>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-glow" aria-hidden="true" />
          <div className="photo-ring floating">
            <img
              src="/images/profile.jpg"
              alt="Nithya Reddy"
              className="profile-photo"
              width="900"
              height="900"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

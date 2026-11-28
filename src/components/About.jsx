import { CONTENT } from '../data/content';
import { GraduationCap, Target, Sparkles } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About Me</h2>

      <div className="container about-grid">
        <div className="about-portrait card">
          <div className="about-photo-ring">
            <img
              src="/images/profile.jpg"
              alt="Nithya Reddy"
              className="about-photo"
              width="900"
              height="900"
            />
          </div>
          <h3>{CONTENT.name}</h3>
          <p className="about-role">{CONTENT.title}</p>
          <div className="about-facts">
            <div>
              <strong>{CONTENT.cgpa}</strong>
              <span>CGPA</span>
            </div>
            <div>
              <strong>{CONTENT.gradYear}</strong>
              <span>Graduating</span>
            </div>
            <div>
              <strong>3+</strong>
              <span>Projects</span>
            </div>
          </div>
        </div>

        <div className="about-copy">
          <p>{CONTENT.intro}</p>
          <p>
            My work sits at the intersection of AI and practical software. On the AI side, I've built
            ScamShield, a platform that uses LLMs and OCR to detect job and internship scams and
            produce explainable risk reports. On the application side, I've developed a full-stack
            stock trading platform with Spring Boot, React and MySQL.
          </p>
          <p>
            I care about clarity: systems that explain their reasoning, interfaces that make complex
            data readable, and code that is easy for the next person to work with. I'm currently
            building an AI Task Planner and looking for placement opportunities starting in 2027.
          </p>

          <div className="about-highlights">
            <div className="highlight">
              <GraduationCap size={20} />
              <div>
                <h4>Education</h4>
                <p>B.Tech CSE · {CONTENT.college}</p>
              </div>
            </div>
            <div className="highlight">
              <Target size={20} />
              <div>
                <h4>Focus</h4>
                <p>AI/ML · Full-stack development</p>
              </div>
            </div>
            <div className="highlight">
              <Sparkles size={20} />
              <div>
                <h4>Approach</h4>
                <p>Explainable systems, clean interfaces</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

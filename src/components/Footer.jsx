import { GithubIcon, LinkedinIcon, MailIcon, ArrowUpIcon } from './BrandIcons';
import { CONTENT } from '../data/content';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <a href="#home" className="footer-logo">
            Nithya Reddy<span>.dev</span>
          </a>
          <div className="footer-socials">
            <a
              href={CONTENT.github}
              className="social-link"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon size={19} />
            </a>
            <a
              href={CONTENT.linkedin}
              className="social-link"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedinIcon size={19} />
            </a>
            <a
              href={`mailto:${CONTENT.email}`}
              className="social-link"
              aria-label="Email"
            >
              <MailIcon size={19} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {CONTENT.name}. All rights reserved.</p>
          <a href="#home" className="back-to-top">
            Back to top <ArrowUpIcon size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
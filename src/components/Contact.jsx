import { GithubIcon, LinkedinIcon, MailIcon } from './BrandIcons';
import { CONTENT } from '../data/content';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <h2 className="section-title">Contact Me</h2>

      <div className="container contact-grid">
        {/* Left column: Contact Information */}
        <div className="contact-left card">
          <h3>Contact Information</h3>

          <ul className="contact-list">
            <li className="contact-item">
              <MailIcon size={18} />
              <a href={`mailto:${CONTENT.email}`}>{CONTENT.email}</a>
            </li>
            <li className="contact-item">
              <GithubIcon size={18} />
              <a href={CONTENT.github}>GitHub</a>
            </li>
            <li className="contact-item">
              <LinkedinIcon size={18} />
              <a href={CONTENT.linkedin}>LinkedIn</a>
            </li>
          </ul>

          <div className="connect-section">
            <h3>Connect With Me</h3>
            <div className="social-links">
              <a
                href={CONTENT.github}
                className="social-link github-link"
                aria-label="GitHub"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon size={22} />
              </a>
              <a
                href={CONTENT.linkedin}
                className="social-link linkedin-link"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedinIcon size={22} />
              </a>
              <a
                href={`mailto:${CONTENT.email}`}
                className="social-link email-link"
                aria-label="Email"
              >
                <MailIcon size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Contact Form */}
        <div className="contact-right card">
          <h3>Send Me a Message</h3>
          <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                required
                minLength={2}
              />
              <span className="field-error" id="name-error"></span>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
              />
              <span className="field-error" id="email-error"></span>
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What would you like to discuss?"
                required
                minLength={10}
              />
              <span className="field-error" id="message-error"></span>
            </div>

            <button type="submit" className="btn-send">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    let errors = false;

    // Name validation
    const nameError = document.getElementById('name-error');
    if (!name || name.length < 2) {
      nameError.textContent = 'Please enter your name.';
      nameError.style.display = 'block';
      errors = true;
    } else {
      nameError.textContent = '';
      nameError.style.display = 'none';
    }

    // Email validation
    const emailError = document.getElementById('email-error');
    if (!email || !isValidEmail(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      emailError.style.display = 'block';
      errors = true;
    } else {
      emailError.textContent = '';
      emailError.style.display = 'none';
    }

    // Message validation
    const messageError = document.getElementById('message-error');
    if (!message || message.length < 10) {
      messageError.textContent = 'Please write a longer message (at least 10 characters).';
      messageError.style.display = 'block';
      errors = true;
    } else {
      messageError.textContent = '';
      messageError.style.display = 'none';
    }

    if (errors) {
      return;
    }

    // Open a prefilled email draft instead of pretending a backend exists
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${CONTENT.email}?subject=${subject}&body=${body}`;
  }

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
}

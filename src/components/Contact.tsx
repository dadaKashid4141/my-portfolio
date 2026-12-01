
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Mail,
  Github,
  Send,
  MapPin,
  CheckCircle2,
  AlertCircle,
  MessageCircle
} from 'lucide-react';
import {
  sendContactMessage,
  type ContactMessage,
} from '../services/contactService';
import './Contact.css';

const initialForm: ContactMessage = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function Contact() {
  const [form, setForm] = useState<ContactMessage>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactMessage>>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!status) return;

    const timer = setTimeout(() => {
      setStatus(null);
    }, 5000);

    return () => clearTimeout(timer);
  }, [status]);

  const validateForm = () => {
    const newErrors: Partial<ContactMessage> = {};

    if (!form.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (form.name.trim().length > 100) {
      newErrors.name = 'Name cannot exceed 100 characters.';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = 'Please enter a valid email address.';
    } else if (form.email.trim().length > 254) {
      newErrors.email = 'Email is too long.';
    }

    if (!form.subject.trim()) {
      newErrors.subject = 'Please enter a subject.';
    } else if (form.subject.trim().length > 150) {
      newErrors.subject = 'Subject cannot exceed 150 characters.';
    }

    if (!form.message.trim()) {
      newErrors.message = 'Please enter your message.';
    } else if (form.message.trim().length > 5000) {
      newErrors.message = 'Message cannot exceed 5000 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading || !validateForm()) return;

    setLoading(true);
    setStatus(null);

    try {
      await sendContactMessage(form);

      setForm(initialForm);
      setErrors({});

      setStatus({
        type: 'success',
        message: "Your message has been sent successfully! I'll get back to you soon.",
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);

      setStatus({
        type: 'error',
        message: 'Something went wrong while sending your message. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <motion.div
          className="section-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2>
            Have a project in <span>mind?</span>
          </h2>
          <p>
            Have an opportunity or an interesting idea? Let's connect
            and build something meaningful.
          </p>
        </motion.div>

        <div className="row g-4 contact-content">
          <motion.div
            className="col-lg-5"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-card">
              <span className="contact-small-label">LET'S TALK</span>

              <h3>
                Let's turn your
                <br />
                <span>ideas into reality.</span>
              </h3>

              <p>
                I'm currently exploring Frontend Developer opportunities
                and open to interesting collaborations.
              </p>

              <a
                href="mailto:dadakashid01@gmail.com"
                className="contact-info-link"
              >
                <div className="contact-info-icon">
                  <Mail size={20} />
                </div>
                <div>
                  <span>Email me at</span>
                  <strong>dadakashid01@gmail.com</strong>
                </div>
                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://wa.me/918308622215"
                target="_blank"
                rel="noreferrer"
                className="contact-info-link"
              >
                <div className="contact-info-icon">
                  <MessageCircle size={20} />
                </div>

                <div>
                  <span>WhatsApp me at</span>
                  <strong>+91 83086 22215</strong>
                </div>

                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://github.com/dadaKashid4141"
                target="_blank"
                rel="noreferrer"
                className="contact-info-link"
              >
                <div className="contact-info-icon">
                  <Github size={20} />
                </div>
                <div>
                  <span>Explore my work</span>
                  <strong>GitHub Profile</strong>
                </div>
                <ArrowUpRight size={19} />
              </a>

              <div className="contact-location">
                <MapPin size={17} />
                <span>India · Open to opportunities</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="col-lg-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="contact-form-card">
              <div className="contact-form-heading">
                <h3>Send me a message</h3>
                <p>I'll be happy to hear from you.</p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name">Your name *</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder=""
                      maxLength={100}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <small className="contact-field-error">
                        {errors.name}
                      </small>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email">Email address *</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder=""
                      maxLength={254}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <small className="contact-field-error">
                        {errors.email}
                      </small>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-subject">Subject *</label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Let's discuss an opportunity"
                      maxLength={150}
                      aria-invalid={!!errors.subject}
                    />
                    {errors.subject && (
                      <small className="contact-field-error">
                        {errors.subject}
                      </small>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message">Your message *</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me a little about your idea..."
                      maxLength={5000}
                      aria-invalid={!!errors.message}
                    />
                    <div className="contact-message-footer">
                      {errors.message && (
                        <small className="contact-field-error">
                          {errors.message}
                        </small>
                      )}
                      <small className="contact-character-count">
                        {form.message.length}/5000
                      </small>
                    </div>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit"
                      className="contact-submit-btn"
                      disabled={loading}
                    >
                      {loading ? 'Sending message...' : 'Send Message'}
                      <Send size={17} />
                    </button>

                    {status && (
                      <motion.p
                        className={`contact-form-note ${status.type}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="status"
                        aria-live="polite"
                      >
                        {status.type === 'success' ? (
                          <CheckCircle2 size={17} />
                        ) : (
                          <AlertCircle size={17} />
                        )}
                        {status.message}
                      </motion.p>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

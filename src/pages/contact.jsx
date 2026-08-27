import { useState } from "react";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email address";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Get in <span>Touch</span></h1>
        <p>Have a question or need help? We are here for you 24/7.</p>
      </div>

      <div className="contact-body">
        {/* Info Cards */}
        <div className="contact-info">
          <h2>Contact Info</h2>
          <div className="info-card"><span>📍</span><div><h4>Address</h4><p>Karachi, Pakistan</p></div></div>
          <div className="info-card"><span>📞</span><div><h4>Phone</h4><p>+92 300 0000000</p></div></div>
          <div className="info-card"><span>✉️</span><div><h4>Email</h4><p>support@shopease.pk</p></div></div>
          <div className="info-card"><span>🕐</span><div><h4>Working Hours</h4><p>Mon–Sat, 9 AM – 6 PM</p></div></div>
          <div className="social-links">
            <a href="#" className="social-btn">𝕏 Twitter</a>
            <a href="#" className="social-btn">📘 Facebook</a>
            <a href="#" className="social-btn">📸 Instagram</a>
          </div>
        </div>

        {/* Form */}
        <div className="contact-form-wrap">
          {submitted ? (
            <div className="success-box">
              <span>✅</span>
              <h3>Message Sent!</h3>
              <p>Thanks for reaching out. We will get back to you within 24 hours.</p>
              <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="btn-reset">Send Another</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h2>Send a Message</h2>
              <div className="form-row">
                <div className="field">
                  <label>Full Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={errors.name ? "error" : ""} />
                  {errors.name && <span className="err-msg">{errors.name}</span>}
                </div>
                <div className="field">
                  <label>Email *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className={errors.email ? "error" : ""} />
                  {errors.email && <span className="err-msg">{errors.email}</span>}
                </div>
              </div>
              <div className="field">
                <label>Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="What is this about?" />
              </div>
              <div className="field">
                <label>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Write your message here..." className={errors.message ? "error" : ""} />
                {errors.message && <span className="err-msg">{errors.message}</span>}
              </div>
              <button type="submit" className="btn-submit">Send Message →</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;

import React, { useState } from 'react';

function Contact({ pageTitle }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true); // show success message
    }
  };

  return (
    <section className="contact">
      <h2>{pageTitle}</h2>

      {!submitted ? (
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>
      ) : (
        <div className="success-message">
          <h3>Congratulations {formData.name}!</h3>
          <p>We will contact you soon.</p>
        </div>
      )}
    </section>
  );
}

export default Contact;

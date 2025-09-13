// src/pages/Contact.js
import React, { useState } from "react";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      // Replace with your actual API endpoint
      // const response = await api.post('/contact', formData);
      
      // Simulate API call for now
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: "📧",
      title: "Email Us",
      detail: "mdhasnainraza2003@gmail.com",
      description: "Get response within 24 hours"
    },
    {
      icon: "📞",
      title: "Call Us",
      detail: "+91 0000000",
      description: "Available 24/7 for support"
    },
    {
      icon: "📍",
      title: "Visit Us",
      detail: "123 Student Hub, Tech City",
      description: "Mon-Fri, 9:00 AM - 6:00 PM"
    },
  ];

  const faqItems = [
    {
      question: "How do I book a mess?",
      answer: "Simply browse our mess listings, select your preferred option, and click 'Book Now'. You'll receive instant confirmation."
    },
    {
      question: "Are the mess reviews authentic?",
      answer: "Yes! All reviews are from verified students who have actually used the mess services. We maintain strict quality control."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, you can cancel your booking up to 24 hours before the start date. Check our cancellation policy for details."
    },
    {
      question: "How do I become a mess partner?",
      answer: "Contact us through this form or email us directly. We'll guide you through our partner onboarding process."
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="hero-container">
          <h1 className="contact-title">
            Get in <span className="highlight">Touch</span>
          </h1>
          <p className="contact-subtitle">
            We're here to help you find your perfect mess or answer any questions you have
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="contact-info-container">
          <h2 className="section-title">How Can We Help You?</h2>
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="info-icon">{info.icon}</div>
                <h3 className="info-title">{info.title}</h3>
                <p className="info-detail">{info.detail}</p>
                <p className="info-description">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contact-form-section">
        <div className="form-container">
          <div className="form-content">
            <div className="form-header">
              <h2 className="form-title">Send Us a Message</h2>
              <p className="form-subtitle">
                Have a question or feedback? We'd love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your phone number"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input form-select"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="booking">Booking Support</option>
                    <option value="technical">Technical Issue</option>
                    <option value="partnership">Mess Partnership</option>
                    <option value="feedback">Feedback</option>
                    <option value="complaint">Complaint</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Tell us more about your inquiry..."
                  rows="6"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner"></span>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <span className="send-icon">📤</span>
                    Send Message
                  </>
                )}
              </button>

              {submitStatus === "success" && (
                <div className="success-message">
                  <span className="success-icon">✅</span>
                  <p>Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</p>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="error-message">
                  <span className="error-icon">❌</span>
                  <p>Sorry, there was an error sending your message. Please try again or contact us directly.</p>
                </div>
              )}
            </form>
          </div>

          <div className="form-sidebar">
            <div className="sidebar-card">
              <h3>Quick Response</h3>
              <p>We typically respond to all inquiries within 24 hours during business days.</p>
              <div className="response-time">
                <span className="time-icon">⏰</span>
                <span>Average response: 2-4 hours</span>
              </div>
            </div>

            <div className="sidebar-card">
              <h3>Student Support</h3>
              <p>Dedicated support team available to help students find their perfect mess solution.</p>
              <div className="support-hours">
                <span className="support-icon">🎓</span>
                <span>24/7 Student Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="faq-container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            {faqItems.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="emergency-section">
        <div className="emergency-container">
          <div className="emergency-card">
            <h3>Need Immediate Help?</h3>
            <p>For urgent matters or emergencies, contact us directly</p>
            <div className="emergency-contacts">
              <a href="tel:+919876543210" className="emergency-btn">
                <span className="phone-icon">📞</span>
                Call Now: +91 0000000
              </a>
              <a href="mailto:support@foodbuddy.com" className="emergency-btn secondary">
                <span className="email-icon">📧</span>
                Email: mdhasnainraza2003@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
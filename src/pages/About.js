// src/pages/About.js
import React from "react";
import "./About.css";

function About() {
  const teamMembers = [
    {
      name: "Development Team",
      role: "Full Stack Development",
      icon: "👨‍💻",
      description: "Creating seamless user experiences"
    },
    {
      name: "Quality Team",
      role: "Food Quality Assurance",
      icon: "👨‍🍳",
      description: "Ensuring the best mess partners"
    },
    {
      name: "Support Team",
      role: "Customer Support",
      icon: "🎧",
      description: "24/7 assistance for students"
    }
  ];

  const features = [
    {
      icon: "🎯",
      title: "Student-Focused",
      description: "Built specifically for student needs and budget constraints"
    },
    {
      icon: "🔍",
      title: "Easy Discovery",
      description: "Find mess options quickly with smart filtering and search"
    },
    {
      icon: "⭐",
      title: "Trusted Reviews",
      description: "Real reviews from real students to help you decide"
    },
    {
      icon: "📍",
      title: "Location-Based",
      description: "Find messes near your college or accommodation"
    },
    {
      icon: "💰",
      title: "Budget-Friendly",
      description: "Compare prices and find options that fit your budget"
    },
    {
      icon: "🚀",
      title: "Fast & Reliable",
      description: "Quick booking with instant confirmation"
    }
  ];

  const stats = [
    { number: "1000+", label: "Happy Students", icon: "🎓" },
    { number: "200+", label: "Partner Messes", icon: "🏠" },
    { number: "50+", label: "Cities", icon: "🌆" },
    { number: "4.8★", label: "Average Rating", icon: "⭐" }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="about-title">
              About <span className="brand-highlight">FoodBuddy</span>
            </h1>
            <p className="about-subtitle">
              Your trusted companion for finding the perfect mess experience
            </p>
            <div className="hero-description">
              <p>
                FoodBuddy helps students find the best mess/hostel food options near them. 
                Easily check location, prices, and availability with our intuitive platform 
                designed specifically for student needs.
              </p>
              <p>
                Our mission is to make food hunting simple, reliable, and affordable for 
                students across the country.
              </p>
            </div>
          </div>
          <div className="hero-illustration">
            <div className="floating-element">
              <span className="element-icon">🍽️</span>
            </div>
            <div className="floating-element delay-1">
              <span className="element-icon">🏠</span>
            </div>
            <div className="floating-element delay-2">
              <span className="element-icon">🎓</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <h2 className="stats-title">Our Impact</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section">
        <div className="mission-container">
          <div className="mission-content">
            <h2 className="section-title">Our Mission</h2>
            <p className="mission-text">
              We believe every student deserves access to quality, affordable meals without 
              the hassle of endless searching. FoodBuddy bridges the gap between students 
              and trusted mess providers, creating a community where good food and great 
              service meet.
            </p>
            <div className="mission-points">
              <div className="mission-point">
                <span className="point-icon">🎯</span>
                <div>
                  <h3>Student-First Approach</h3>
                  <p>Every feature is designed with student needs in mind</p>
                </div>
              </div>
              <div className="mission-point">
                <span className="point-icon">🤝</span>
                <div>
                  <h3>Trust & Transparency</h3>
                  <p>Honest reviews and transparent pricing always</p>
                </div>
              </div>
              <div className="mission-point">
                <span className="point-icon">🌟</span>
                <div>
                  <h3>Quality Assurance</h3>
                  <p>Partnering only with verified, quality mess providers</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mission-visual">
            <div className="visual-card">
              <h3>Why Students Choose Us</h3>
              <ul className="benefits-list">
                <li>✅ Verified mess partners</li>
                <li>✅ Real student reviews</li>
                <li>✅ Budget-friendly options</li>
                <li>✅ Easy booking process</li>
                <li>✅ 24/7 customer support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">What Makes Us Different</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="team-container">
          <h2 className="section-title">Our Team</h2>
          <p className="team-subtitle">
            Dedicated professionals working to make your food journey better
          </p>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-icon">{member.icon}</div>
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-description">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Find Your Perfect Mess?</h2>
          <p className="cta-subtitle">
            Join thousands of students who have found their ideal food solution
          </p>
          <div className="cta-buttons">
            <a href="/" className="cta-btn primary">
              Explore Messes
            </a>
            <a href="/contact" className="cta-btn secondary">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
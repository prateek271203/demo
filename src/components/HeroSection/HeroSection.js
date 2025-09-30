import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg" />
      <div className="container hero-content text-center">
        <h1 className="display-4 fw-bold text-light mb-3">Organize Your Work, Achieve More</h1>
        <p className="lead text-light mb-4">Taskify Pro helps you manage tasks, boost productivity, and stay on top of your goals with a beautiful dashboard and smart features.</p>
        <a href="/dashboard" className="btn btn-warning btn-lg shadow">Get Started</a>
      </div>
    </section>
  );
};

export default HeroSection;

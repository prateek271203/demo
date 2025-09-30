import React from "react";


const About = () => (
  <div className="d-flex justify-content-center align-items-center min-vh-100" style={{background: "#f7f7f7"}}>
    <div className="card p-4 shadow-lg w-100" style={{maxWidth: 700, borderRadius: "1rem", background: "#fff"}}>
      <div className="row g-4 align-items-center">
        <div className="col-md-5 text-center">
          <img src="/logo512.png" alt="Taskify Pro" className="img-fluid mb-3" style={{maxHeight: '180px'}} />
        </div>
        <div className="col-md-7">
          <h2 className="mb-3 text-center text-md-start">About Us</h2>
          <p>
            <strong>Taskify Pro</strong> is a productivity platform designed to help you organize tasks, manage your workflow, and achieve your goals efficiently. Our mission is to empower users with simple yet powerful tools for everyday work and collaboration.
          </p>
          <ul className="mb-0">
            <li>Organize and track your events and tasks easily</li>
            <li>Modern dashboard and user-friendly interface</li>
            <li>Secure authentication and guest user flow</li>
            <li>Beautiful design and responsive layout</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default About;

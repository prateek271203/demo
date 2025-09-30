import React from "react";


const Contact = () => (
  <div className="d-flex justify-content-center align-items-center min-vh-100" style={{background: "#f7f7f7"}}>
    <div className="card p-4 shadow-lg w-100" style={{maxWidth: 500, borderRadius: "1rem", background: "#fff"}}>
      <h2 className="mb-4 text-center">Contact Us</h2>
      <form className="row g-3">
        <div className="col-12">
          <input type="text" className="form-control" placeholder="Your Name" required />
        </div>
        <div className="col-12">
          <input type="email" className="form-control" placeholder="Your Email" required />
        </div>
        <div className="col-12">
          <textarea className="form-control" rows="4" placeholder="Your Message" required></textarea>
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-warning w-100">Send Message</button>
        </div>
      </form>
    </div>
  </div>
);

export default Contact;

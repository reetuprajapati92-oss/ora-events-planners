import React from "react";

function Services() {
  return (
    <section id="services" className="section services">

      <div className="section-heading">
        <p className="small-heading">WHAT WE OFFER</p>
        <h2>Our Professional Services</h2>
      </div>

      <div className="service-grid">

        <div className="service-card">
          <h3>Event Decoration</h3>
          <p>Creative themes and beautiful decorations.</p>
        </div>

        <div className="service-card">
          <h3>Catering</h3>
          <p>Food arrangements for your guests.</p>
        </div>

        <div className="service-card">
          <h3>Photography</h3>
          <p>Capture every beautiful moment.</p>
        </div>

        <div className="service-card">
          <h3>Music & Entertainment</h3>
          <p>DJ and entertainment arrangements.</p>
        </div>

      </div>
    </section>
  );
}

export default Services;
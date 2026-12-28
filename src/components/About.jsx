import React from "react";

function About() {
  return (
    <section id="about" className="about section">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900"
          alt="Event Decoration"
        />
      </div>

      <div className="about-content">

        <p className="small-heading">
          ABOUT OUR COMPANY
        </p>

        <h2>
          Creating Moments That Last Forever
        </h2>

        <p>
          ORA Event Planners creates beautiful and
          memorable celebrations. We organise events
          according to your dreams and requirements.
        </p>

        <a href="#services" className="primary-btn">
          Discover More
        </a>

      </div>
    </section>
  );
}

export default About;
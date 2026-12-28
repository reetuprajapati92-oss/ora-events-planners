
import React from "react";

function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-tag">
          ✦  WELCOME TO ORA EVENT PLANNERS  ✦
        </p>

        <h1>
          Creating
          <span> Beautiful </span>
          <br />
          Memories For
          <br />
          Every Occasion
        </h1>

        <p className="hero-description">
          From dreamy weddings to unforgettable birthdays,
          we transform your special moments into magical
          celebrations.
        </p>

        <div className="hero-buttons">

          <a href="#events" className="primary-btn">
            Explore Our Events ↗
          </a>

          <a href="#about" className="secondary-btn">
            Discover More
          </a>

        </div>

        <div className="hero-bottom">
          <span>CREATIVITY</span>
          <span>✦</span>
          <span>ELEGANCE</span>
          <span>✦</span>
          <span>CELEBRATION</span>
        </div>

      </div>

    </section>
  );
}

export default Hero;

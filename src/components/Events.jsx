import React from "react";

const events = [
  {
    name: "Birthday Party",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700"
  },
  {
    name: "Wedding",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=700"
  },
  {
    name: "Anniversary",
    image: "https://images.unsplash.com/photo-1519225421980-888cb9ee164d?w=700"
  },
  {
    name: "Baby Shower",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=700"
  },
  {
    name: "Bachelor Party",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700"
  },
  {
    name: "Nam Karan",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=700"
  }
];

function Events() {
  return (
    <section id="events" className="section events">

      <div className="section-heading">
        <p className="small-heading">OUR SPECIALITIES</p>
        <h2>Events We Organise</h2>
      </div>

      <div className="event-grid">

        {events.map((event, index) => (
          <div className="event-card" key={index}>

            <img src={event.image} alt={event.name} />

            <div className="event-info">
              <h3>{event.name}</h3>
              <a href="#contact">Enquire Now →</a>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Events;
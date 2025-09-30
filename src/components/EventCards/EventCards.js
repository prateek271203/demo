import React from "react";
import { useNavigate } from "react-router-dom";
import "./EventCards.css";

const events = [
  {
    id: 1,
    title: "React Workshop",
    time: "10:00 AM",
    host: "Prateek Sharma",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    title: "Design Sprint",
    time: "12:00 PM",
    host: "Aditi Verma",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    title: "Node.js Meetup",
    time: "2:00 PM",
    host: "Rahul Singh",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 4,
    title: "UI/UX Seminar",
    time: "3:30 PM",
    host: "Sneha Kapoor",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 5,
    title: "Startup Pitch",
    time: "5:00 PM",
    host: "Vikram Chauhan",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 6,
    title: "AI Conference",
    time: "6:30 PM",
    host: "Megha Joshi",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 7,
    title: "Hackathon",
    time: "8:00 PM",
    host: "Rohan Mehta",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 8,
    title: "Web Dev Bootcamp",
    time: "9:30 PM",
    host: "Priya Singh",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
  }
];


const EventCards = () => {
  const navigate = useNavigate();
  return (
    <section className="container py-5">
      <h2 className="mb-4 text-center">Upcoming Events</h2>
      <div className="row g-4">
        {events.map(event => (
          <div className="col-12 col-sm-6 col-md-3" key={event.id}>
            <div className="card h-100 shadow-sm">
              <img src={event.image} className="card-img-top" alt={event.title} style={{height: '160px', objectFit: 'cover'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{event.title}</h5>
                <p className="card-text mb-1"><strong>Time:</strong> {event.time}</p>
                <p className="card-text mb-2"><strong>Host:</strong> {event.host}</p>
                <button className="btn btn-warning mt-auto" onClick={() => navigate(`/event/${event.id}`)}>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EventCards;

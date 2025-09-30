
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useNavigate as useNav } from "react-router-dom";

const events = [
  {
    id: 1,
    title: "React Workshop",
    time: "10:00 AM",
    host: "Prateek Sharma",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
    description: "Learn React fundamentals and build interactive UIs in this hands-on workshop."
  },
  {
    id: 2,
    title: "Design Sprint",
    time: "12:00 PM",
    host: "Aditi Verma",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    description: "A fast-paced design sprint to solve real-world problems with creative solutions."
  },
  {
    id: 3,
    title: "Node.js Meetup",
    time: "2:00 PM",
    host: "Rahul Singh",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
    description: "Meet fellow Node.js developers and share backend development tips."
  },
  {
    id: 4,
    title: "UI/UX Seminar",
    time: "3:30 PM",
    host: "Sneha Kapoor",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80",
    description: "Explore the latest trends in UI/UX design and user research."
  },
  {
    id: 5,
    title: "Startup Pitch",
    time: "5:00 PM",
    host: "Vikram Chauhan",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    description: "Pitch your startup idea to investors and get valuable feedback."
  },
  {
    id: 6,
    title: "AI Conference",
    time: "6:30 PM",
    host: "Megha Joshi",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=400&q=80",
    description: "Join the AI revolution and learn about the latest advancements in artificial intelligence."
  },
  {
    id: 7,
    title: "Hackathon",
    time: "8:00 PM",
    host: "Rohan Mehta",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
    description: "Compete in a coding marathon and build innovative solutions overnight."
  },
  {
    id: 8,
    title: "Web Dev Bootcamp",
    time: "9:30 PM",
    host: "Priya Singh",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
    description: "Master web development from scratch in this intensive bootcamp."
  }
];

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find(e => e.id === Number(id));

  const handleRegister = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      navigate("/login");
    } else {
      alert("Registered successfully for " + event.title);
      // You can save registration info in localStorage if needed
    }
  };

  if (!event) return <div className="container py-5">Event not found.</div>;

  return (
    <div className="container py-5">
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <img src={event.image} alt={event.title} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6">
          <h2 className="mb-3">{event.title}</h2>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Host:</strong> {event.host}</p>
          <p>{event.description}</p>
          <button className="btn btn-warning btn-lg mt-3" onClick={handleRegister}>Register</button>
        </div>
      </div>
      <h3 className="mb-4">Recent Events</h3>
      <div className="row g-4">
        {events.filter(e => e.id !== event.id).slice(0, 4).map(recent => (
          <div className="col-12 col-sm-6 col-md-3" key={recent.id}>
            <div className="card h-100 shadow-sm">
              <img src={recent.image} className="card-img-top" alt={recent.title} style={{height: '140px', objectFit: 'cover'}} />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{recent.title}</h5>
                <p className="card-text mb-1"><strong>Time:</strong> {recent.time}</p>
                <p className="card-text mb-2"><strong>Host:</strong> {recent.host}</p>
                <button className="btn btn-outline-warning mt-auto" onClick={() => navigate(`/event/${recent.id}`)}>View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventDetail;

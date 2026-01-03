import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Clock, Calendar } from 'lucide-react';
import './Events.css';

const EventsList = ({ events }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 300;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="events-section">
      <div className="section-header-events">
        <h3>Upcoming Events & Workshops</h3>
        <div className="scroll-controls">
          <button onClick={() => scroll('left')} className="scroll-btn">
            <ChevronLeft size={16} />
          </button>
          <button onClick={() => scroll('right')} className="scroll-btn">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="events-scroll-container" ref={scrollRef}>
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <div className="event-image-placeholder">
                <span className="workshop-badge">Workshop</span>
            </div>
            <div className="event-content">
              <div className="event-date-box">
                <span className="event-day-name">{event.date.split(' ')[0]}</span>
                <span className="event-day-num">{event.date.split(' ')[1]}</span>
              </div>
              <div className="event-details">
                <h4 className="event-title">{event.title}</h4>
                <div className="event-meta">
                  <Clock size={12} />
                  <span>{event.time}</span>
                </div>
                <hr className="event-divider" />
                <p className="event-organizer">Organized by: {event.organizer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventsList;

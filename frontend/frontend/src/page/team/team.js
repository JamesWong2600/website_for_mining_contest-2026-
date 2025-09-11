import React from 'react';
import './team.css';
import { useNavigate } from 'react-router-dom';
import icon1 from '../../assets/icon/icon1.png';

const cards = [
  {
    title: 'Card 1',
    image: icon1,
    button: 'Learn More',
  },
  {
    title: 'Card 2',
    image: 'https://via.placeholder.com/300x180?text=Card+2',
    button: 'Learn More',
  },
  {
    title: 'Card 3',
    image: 'https://via.placeholder.com/300x180?text=Card+3',
    button: 'Learn More',
  },
  {
    title: 'Card 4',
    image: 'https://via.placeholder.com/300x180?text=Card+4',
    button: 'Learn More',
  },
];




function Event() {
  const navigate = useNavigate();
  const switchPage = (page) => {
    navigate(`/${page}`);
  };
  return (
	<>
	<h1>麥塊挖礦大賽公益組織</h1>
	<div className="navbar">
        <div className="navbar-left">
          <span className="nav-item" onClick={() => switchPage('Announcement')}>Announcement</span>
          <span className="nav-item" onClick={() => switchPage('Event')}>Event</span>
          <span className="nav-item" onClick={() => switchPage('Team')}>Team</span>
        </div>
        <div className="navbar-right">
          <button className="logout-btn">Logout</button>
        </div>
      </div>
    <div className="card-container">
      {cards.map((card, idx) => (
        <div className="card" key={idx}>
          <h2 className="card-title">{card.title}</h2>
          <img className="card-image" src={card.image} alt={card.title} />
          <button className="card-button">{card.button}</button>
        </div>
      ))}
    </div>
	</>
  );
}

export default Event;
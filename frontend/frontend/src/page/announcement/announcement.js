import React from 'react';
import './announcement.css';
import { useNavigate } from 'react-router-dom';
const announcements = [
  {
    title: "Welcome to the Mining Contest!",
    date: "2025-09-01",
    content: "We are excited to announce the start of the 2026 Minecraft Mining Contest. Stay tuned for updates and event schedules!"
  },
  {
    title: "Registration Open",
    date: "2025-09-05",
    content: "Team and individual registrations are now open. Please register before October 1st to secure your spot."
  },
  {
    title: "Rules Updated",
    date: "2025-09-08",
    content: "The contest rules have been updated. Please review the new rules on the official website."
  }
];

function Announcement() {
  const navigate = useNavigate();
  const switchPage = (page) => {
  navigate(`/${page}`);
  };
  return (
    <>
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
    <div className="announcement-page">
      <h1 className="announcement-header">Announcements</h1>
      <div className="announcement-list">
        {announcements.map((a, idx) => (
          <div className="announcement-card" key={idx}>
            <div className="announcement-title">{a.title}</div>
            <div className="announcement-date">{a.date}</div>
            <div className="announcement-content">{a.content}</div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}

export default Announcement;
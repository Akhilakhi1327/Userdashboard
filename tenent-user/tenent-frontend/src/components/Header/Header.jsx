import React from 'react';
import { Calendar } from 'lucide-react';
import './Header.css';

const Header = ({ user, currentDate }) => {
  return (
    <header className="header">
      <div className="header-welcome">
        <h1>Hi, {user.name} 👋</h1>
        <p>Continue your learning journey</p>
      </div>
      <div className="header-date">
        <Calendar size={18} />
        <span>{currentDate}</span>
      </div>
    </header>
  );
};

export default Header;

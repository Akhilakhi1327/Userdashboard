import React from 'react';
import { LayoutDashboard, BookOpen, FileText, Award, Settings, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">L</div>
        <span className="logo-text">LearnHub</span>
      </div>
      
      <nav className="sidebar-nav">
        <a href="#" className="nav-item active">
          <LayoutDashboard size={20} />
          <span className="nav-text">Dashboard</span>
        </a>
        {/* <a href="#" className="nav-item">
          <BookOpen size={20} />
          <span className="nav-text">My Courses</span>
        </a>
        <a href="#" className="nav-item">
          <FileText size={20} />
          <span className="nav-text">My Exams</span>
        </a>
        <a href="#" className="nav-item">
          <Award size={20} />
          <span className="nav-text">Achievements</span>
        </a> */}
      </nav>

      {/* <div className="sidebar-footer">
        <a href="#" className="nav-item">
          <Settings size={20} />
          <span className="nav-text">Settings</span>
        </a>
        <a href="#" className="nav-item">
          <LogOut size={20} />
          <span className="nav-text">Logout</span>
        </a>
      </div> */}
    </div>
  );
};

export default Sidebar;

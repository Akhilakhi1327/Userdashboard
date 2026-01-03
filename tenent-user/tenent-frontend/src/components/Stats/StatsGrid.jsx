import React from 'react';
import { BookOpen, FileText, TrendingUp, Award } from 'lucide-react';
import './Stats.css';

const iconMap = {
  BookOpen: BookOpen,
  FileText: FileText,
  TrendingUp: TrendingUp,
  Award: Award
};

const StatsCard = ({ label, value, subValue, unit, icon }) => {
  const Icon = iconMap[icon];
  
  return (
    <div className="stats-card">
      <div className="stats-icon-wrapper">
        {Icon && <Icon size={24} className="stats-icon" />}
      </div>
      <div className="stats-content">
        <p className="stats-label">{label}</p>
        <div className="stats-value-wrapper">
          <h3 className="stats-value">{value}</h3>
          {unit && <span className="stats-unit">{unit}</span>}
          {subValue && <span className="stats-subvalue">{subValue}</span>}
        </div>
      </div>
      <a href="#" className="stats-link">View Details &gt;</a>
    </div>
  );
};

const StatsGrid = ({ stats }) => {
  return (
    <div className="stats-grid">
      {stats.map((stat) => (
        <StatsCard key={stat.id} {...stat} />
      ))}
    </div>
  );
};

export default StatsGrid;

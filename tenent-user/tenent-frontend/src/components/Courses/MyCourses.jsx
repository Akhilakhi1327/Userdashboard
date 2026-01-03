import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Calendar } from 'lucide-react';
import './Courses.css';

const MyCourses = ({ courses }) => {
  const { summary, list } = courses;

  return (
    <div className="courses-section card">
      <div className="section-header">
        <h3>My Courses</h3>
        <a href="#">View All &gt;</a>
      </div>

      <div className="courses-content">
        <div className="chart-summary-row">
          <div className="cert-stats">
            <div className="donut-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={summary.data}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={2}
                    dataKey="value"
                    stroke="none"
                  >
                    {summary.data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="donut-center-text">
                <span className="donut-total">{summary.total}</span>
                <span className="donut-label">Total</span>
              </div>
            </div>
            
            <div className="legend-list">
              {summary.data.map((item, index) => (
                <div key={index} className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: item.color }}></span>
                  <span className="legend-text">{item.name}</span>
                  <span className="legend-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="list-column">
          {list.map((course) => {
            return (
              <div key={course.id} className="course-item">
                <div className="course-image-box">
                  <img src={course.image} alt={course.title} className="course-thumb" />
                </div>
                <div className="course-info">
                  <h4>{course.title}</h4>
                  <div className="course-date">
                    <Calendar size={12} />
                    <span>{course.date}</span>
                  </div>
                </div>
                <div className="course-progress-circle">
                   {/* Simple SVG circle progress */}
                   <svg width="40" height="40" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#eee"
                        strokeWidth="3"
                      />
                      <path
                        d="M18 2.0845
                          a 15.9155 15.9155 0 0 1 0 31.831
                          a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        strokeDasharray={`${course.progress}, 100`}
                      />
                      <text x="18" y="20.35" className="percentage">{course.progress}%</text>
                    </svg>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MyCourses;

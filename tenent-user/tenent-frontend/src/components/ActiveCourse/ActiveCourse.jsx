import React from 'react';
import { Play } from 'lucide-react';
import './ActiveCourse.css';

const ActiveCourse = ({ course }) => {
  return (
    <div className="active-course-card">
      <div className="course-image-container">
        {course.image ? (
          <img src={course.image} alt={course.title} className="course-image" />
        ) : (
          <div className="course-image-placeholder">
              <div className="react-logo-mock">⚛</div>
          </div>
        )}
      </div>
      <div className="course-details">
        <div className="status-badge">IN PROGRESS</div>
        <h2 className="course-title">{course.title}</h2>
        <p className="course-module">{course.module}</p>
        
        <div className="progress-container">
          <div className="progress-label">
            <span>Course Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="progress-bar-bg">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>
      </div>
      <button className="continue-btn">
        <Play size={16} fill="white" />
        Continue Learning
      </button>
    </div>
  );
};

export default ActiveCourse;

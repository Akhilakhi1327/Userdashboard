import React from 'react';
import './Recommended.css';

const RecommendedCourses = ({ courses }) => {
  return (
    <div className="recommended-section card">
      <div className="section-header">
        <h3>Recommended Courses</h3>
        <a href="#">View All &gt;</a>
      </div>

      <div className="recommended-list">
        {courses.map((course) => (
          <div key={course.id} className="recommended-item">
            <div className="rec-image-box">
              <img src={course.image} alt={course.title} className="rec-image" />
            </div>
            <div className="rec-info">
              <h4>{course.title}</h4>
              <p className="rec-status">
                <span className="status-icon-small">📄</span>
                {course.status}
              </p>
            </div>
            <button className="enroll-btn">Enrol Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedCourses;

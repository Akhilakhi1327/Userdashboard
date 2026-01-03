import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CheckSquare, Clock } from 'lucide-react';
import './Exams.css';

const MyExams = ({ exams }) => {
  const { summary, list } = exams;

  const getStatusClass = (status) => {
    switch (status) {
      case 'Passed': return 'status-passed';
      case 'Failed': return 'status-failed';
      case 'Pending': return 'status-pending';
      default: return '';
    }
  };

  return (
    <div className="exams-section card">
      <div className="section-header">
        <h3>My Exams</h3>
        <a href="#">View All &gt;</a>
      </div>

      <div className="exams-content">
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
          {list.map((exam) => (
            <div key={exam.id} className="exam-item">
              <div className="exam-icon-box">
                <CheckSquare size={18} color="white" />
              </div>
              <div className="exam-info">
                <h4>{exam.title}</h4>
                <div className="exam-time">
                  <Clock size={12} />
                  <span>{exam.time}</span>
                </div>
              </div>
              <div className={`exam-status-badge ${getStatusClass(exam.status)}`}>
                {exam.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MyExams;

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Award } from 'lucide-react';
import './Certificates.css';

const Certificates = ({ certificates }) => {
  const { featured, summary } = certificates;

  return (
    <div className="certificates-section card">
      <div className="section-header">
        <h3>Certificates & Achievements</h3>
        <a href="#">View All &gt;</a>
      </div>

      <div className="certificates-content">
        <div className="featured-certificate">
          <div className="cert-icon-box">
            <Award size={24} color="white" />
          </div>
          <div className="cert-info">
            <h4>{featured.title}</h4>
            <p>{featured.date}</p>
          </div>
        </div>

        <div className="cert-stats">
            <div className="cert-chart-wrapper">
                <div className="donut-wrapper-small">
                    <ResponsiveContainer width="100%" height={120}>
                    <PieChart>
                        <Pie
                        data={summary.data}
                        cx="50%"
                        cy="50%"
                        innerRadius={35}
                        outerRadius={50}
                        paddingAngle={0}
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
                    <div className="donut-center-text-small">
                        <span className="donut-total-small">{summary.total}</span>
                        <span className="donut-label-small">Total</span>
                    </div>
                </div>
            </div>
            
            <div className="cert-legend">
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
    </div>
  );
};

export default Certificates;

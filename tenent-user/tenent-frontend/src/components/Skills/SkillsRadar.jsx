import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';
import './Skills.css';

const SkillsRadar = ({ skills }) => {
  return (
    <div className="skills-section card">
      <h3 className="section-title">Skills Competency</h3>
      <div className="radar-container">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skills.data}>
            <PolarGrid stroke="#E5E7EB" strokeWidth={1.16} />
            <PolarAngleAxis dataKey="subject" tick={{ fill: '#666', fontSize: 12 }} />
            <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
            <Radar
              name="Skills Target"
              dataKey="fullMark"
              stroke="#3B82F6"
              strokeWidth={2.32}
              fill="#3B82F64D"
              fillOpacity={1}
            />
            <Radar
              name="Skills Achieved"
              dataKey="A"
              stroke="#2D5652"
              strokeWidth={2.32}
              fill="#E5F2E9"
              fillOpacity={1}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SkillsRadar;

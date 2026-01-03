import React from 'react';
import { Video, FileText, Layout, File } from 'lucide-react';
import './Materials.css';

const iconMap = {
  VIDEO: Video,
  DOCUMENT: FileText,
  RESOURCE: Layout,
  FILE: File
};

const colorMap = {
  VIDEO: '#155DFC', 
  DOCUMENT: '#155DFC', 
  RESOURCE: '#155DFC', 
  FILE: '#155DFC' 
};

const LearningMaterials = ({ materials }) => {
  return (
    <div className="materials-section card">
      <div className="section-header">
        <h3>Latest Learning Materials</h3>
        <a href="#">View All &gt;</a>
      </div>

      <div className="materials-list">
        {materials.map((material) => {
          const color = colorMap[material.type] || '#666';
          
          return (
            <div key={material.id} className="material-item">
              <div className="material-icon-box" style={{ backgroundColor: color }}>
                <span className="material-emoji">{material.icon}</span>
              </div>
              <div className="material-info">
                <div className="material-type-row">
                  <span className="material-type" style={{ color: color }}>{material.type}</span>
                  <h4 className="material-title">{material.title}</h4>
                </div>
                <div className="material-author-row">
                  {material.avatar ? (
                    <img src={material.avatar} alt={material.author} className="author-avatar" />
                  ) : (
                    <div className="author-avatar"></div>
                  )}
                  <span className="author-name">{material.author}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LearningMaterials;

import React from 'react';

const ReportCard = ({ title, description, status }) => {
  return (
    <div className="glass-card mb-3" style={{ maxWidth: '18rem' }}>
      <div className="card-header" style={{ background: 'transparent', border: 'none' }}>
        {status}
      </div>
      <div className="card-body p-0 mt-2">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">{description}</p>
      </div>
    </div>
  );
};

export default ReportCard;

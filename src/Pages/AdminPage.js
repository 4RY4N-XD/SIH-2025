import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import MyReports from '../Components/MyReports';
import Footer from '../Components/Footer';
import mapImage1 from '../Components/map.jpg'; // ✅ Import your image
import mapImage2 from '../Components/pieChart.jpg'; // ✅ Import your image
import mapImage3 from '../Components/table.jpg'; // ✅ Import your image

const AdminPage = () => {
  const [reports, setReports] = useState([
    { id: 1, title: 'Ocean Hazard 1', description: 'Hazard report 1', status: 'Pending' },
    { id: 2, title: 'Ocean Hazard 2', description: 'Hazard report 2', status: 'Approved' },
    { id: 3, title: 'Ocean Hazard 3', description: 'Hazard report 3', status: 'Rejected' },
  ]);

  const containerStyle = {
    display: 'flex',
    gap: '20px',
    margin: '40px 0',
    flexWrap: 'wrap',
    justifyContent: 'center',
  };

  const cardStyle = {
    width: '500px',
    height: '500px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  };

  const imageStyle = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  };

  return (
    <div>
      <Navbar />

      {/* Section 1: Reports */}
      <div style={containerStyle}>
        <div style={{ width: '1000px' }}>
          <MyReports reports={reports} />
        </div>
      </div>

      {/* Section 2: Map and Chart */}
      <div style={containerStyle}>
        <div style={cardStyle}>
          <img src={mapImage1} alt="Map preview" style={imageStyle} />
        </div>
        <div style={cardStyle}>
          <img src={mapImage2} alt="Table preview" style={imageStyle} />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminPage;
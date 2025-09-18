import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import MyReports from '../Components/MyReports';
import Footer from '../Components/Footer';

const AdminPage = () => {
    const [reports, setReports] = useState([
        { id: 1, title: 'Ocean Hazard 1', description: 'Hazard report 1', status: 'Pending' },
        { id: 2, title: 'Ocean Hazard 2', description: 'Hazard report 2', status: 'Approved' },
        { id: 3, title: 'Ocean Hazard 3', description: 'Hazard report 3', status: 'Rejected' },
    ]);

    return (
        <div>
            <Navbar />

            <div className="d-flex gap-3 my-4 flex-wrap">
                <div className="flex-grow-1">
                    <MyReports reports={reports} />
                </div>
                <div className="flex-grow-1 bg-light glass-card" style={{ minHeight: '300px' }}>
                    Map will appear here
                </div>
            </div>

            <div className="d-flex gap-3 my-4 flex-wrap">
                <div className="flex-grow-1 bg-light glass-card" style={{ minHeight: '300px' }}>
                    Table will appear here
                </div>
                <div className="flex-grow-1 bg-light glass-card" style={{ minHeight: '300px' }}>
                    Charts will appear here
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AdminPage;

import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import MyReports from '../Components/MyReports';
import IntakeReports from '../Components/IntakeReports';
import Footer from '../Components/Footer';

const UserPage = () => {

    const [reports, setReports] = useState([
        { id: 1, title: 'Ocean Hazard 1', description: 'Hazard report 1', status: 'Pending' },

    ]);


    const addReport = (newReport) => {
        setReports((prevReports) => [
            ...prevReports,
            { ...newReport, id: prevReports.length + 1 },
        ]);
    };

    return (
        <div>
            <Navbar />
            <div className="container mt-4">
                <div className="row">
                    {/* Left column: Reports */}
                    <div className="col-lg-7 mb-4">
                        <h2 className="mb-3 text-white">My Reports</h2>
                        <MyReports reports={reports} />
                    </div>

                    <div className="col-lg-5 mb-4">
                        <h2 className="mb-3 text-white">Submit a New Report</h2>
                        <IntakeReports addReport={addReport} />
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default UserPage;

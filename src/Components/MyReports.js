import React from 'react';
import ReportCard from './ReportCard';

const MyReports = ({ reports }) => {
    return (
        <div className="d-flex flex-row flex-wrap gap-3">
            {reports.map((report) => (
                <ReportCard
                    key={report.id}
                    title={report.title}
                    description={report.description}
                    status={report.status}
                />
            ))}
        </div>
    );
};

export default MyReports;
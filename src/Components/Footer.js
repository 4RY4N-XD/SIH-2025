import React from 'react';
import './myComp.css';

const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <div className="footer">
            <p>© {year} Ocean Hazard Reporting. All rights reserved.</p>
        </div>
    );
};

export default Footer;

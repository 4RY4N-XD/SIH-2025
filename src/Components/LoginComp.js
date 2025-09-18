import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './myComp.css';
import GoogleLogin from './GoogleLogin';
import UserTypeDropdown from './UserTypeDropdown';

const LoginComp = () => {
  const [userType, setUserType] = useState('Select Role'); 
  const navigate = useNavigate();

  const handleLogin = () => {
    if (userType === 'Admin') {
      navigate('/admin');
    } else if (userType === 'User') {
      navigate('/user');
    } else {
      alert('Please select a role!');
    }
  };

  return (
    <div className="parent">
      {/* Title */}

      <div className="Title">
        Ocean Hazard Reporting
      </div>

      {/* Form container */}
      <div className="relative-container">
        <div className="blur-box">

          <div className="head">
            Sign In
            </div>

          {/* Dropdown for Admin/User */}
          <div >  
            <div className = "dropdownlist">
               <UserTypeDropdown userType={userType} setUserType={setUserType} />
            </div>
            <div className='GoogleLoginText'>
                      {/* Google login button */}
            <GoogleLogin />
            </div>
          </div>
         



          {/* Login button */}
          <button
            type="submit"
            className="btn btn-primary w-100 mt-3"
            onClick={handleLogin}
          >
            Login
          </button>

        </div>
      </div>
    </div>
  );
};

export default LoginComp;

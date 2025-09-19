import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import './myComp.css';
import UserTypeDropdown from './UserTypeDropdown';
import google from './google.png'; // Ensure you have a Google logo image in the same directory

const LoginComp = () => {
  const [userType, setUserType] = useState('Select Role');
  const navigate = useNavigate();

  // ✅ Function to fetch user info
  const fetchGoogleUser = async (accessToken) => {
    try {
      const res = await axios.get('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      console.log("User Info:", res.data);
      return res.data;
    } catch (error) {
      console.error("Failed to fetch user info:", error);
      return null;
    }
  };

  // ✅ Google login handler
  const login = useGoogleLogin({
    onSuccess: async tokenResponse => {
      const user = await fetchGoogleUser(tokenResponse.access_token);

      if (!user) return;

      // Navigate based on selected role
      if (userType === 'Admin') {
        navigate('/admin');
      } else if (userType === 'User') {
        navigate('/user');
      } else {
        alert('Please select a role!');
      }
    },
    onError: () => {
      console.error("Google login failed");
    },
  });

  return (
    <div className="parent">
      <div className="MainTitle">
        <div className="Title">Sagar Suraksha</div>
        <div className="subTitle">Citizen Portal</div>
      </div>


      <div className="relative-container">
        <div className="blur-box">
          <div className="head">Sign In</div>

          <div>
            <div className="dropdownlist">
              <UserTypeDropdown userType={userType} setUserType={setUserType} />
            </div>

            <div className="GoogleLoginText">
              <button onClick={() => login()} className="btn btn-google">
                <img src={google} alt="Google Logo" className="google-logo" />
                Login with Google
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 mt-3"
            onClick={() => {
              alert('Please use Google Login button above.');
            }}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginComp;
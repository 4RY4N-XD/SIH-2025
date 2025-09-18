import React from 'react'
import google from './google.png';

const GoogleLogin = () => {
  return (
    <div className="d-flex justify-content-center mt-3" style={{
      padding: "30px"
    }}>
      <button
        type="button"
        className="btn btn-dark d-flex align-items-center position-relative"
        style={{
          width: "320px",
          height: "81px",
          borderRadius: "15px",
          border: "1px solid #7c838a",
        }}
      >
        <img
          src={google}
          alt="Google"
          style={{
            width: "55px",
            height: "55px",
            position: "absolute",
            top: "12px",
            left: "10px",
          }}
        />
        <span
          style={{
            marginLeft: "90px",
            fontFamily: "Poppins, Helvetica, sans-serif",
            fontWeight: "700",
            color: "#ffffff",
            fontSize: "14px",
          }}
        >
          Sign up with Google
        </span>
      </button>
    </div>
  )
}

export default GoogleLogin;

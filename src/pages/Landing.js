import React from "react";
import { Link } from "react-router-dom";
import "../App.css";

function Landing() {
  return (
    <div style={{ marginTop: 60, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="landing-btn-group">
        <Link to="/leadership" className="landing-btn">Leadership</Link>
        <Link to="/about" className="landing-btn">About</Link>
        <Link to="/careers" className="landing-btn">Careers</Link>
      </div>
    </div>
  );
}

export default Landing;


import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Navbar from "./Navbar";
import Landing from "./pages/Landing";
import Leadership from "./pages/Leadership";
import About from "./pages/About";
import Careers from "./pages/Careers";
import "./App.css";

function App() {
  return (
    <Router>
      <div style={{position:'relative', minHeight:'100vh'}}>
        <svg className="page-bg-svg" width="100%" height="100%" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#daf0f7" />
              <stop offset="100%" stopColor="#edeefc" />
            </linearGradient>
          </defs>
          <path d="M0,320 C320,440 760,150 1440,440 L1440,800 L0,800 Z"
                fill="url(#grad1)" opacity="0.72"/>
          <circle cx="1300" cy="120" r="180" fill="#e0eaff" fillOpacity="0.28" />
        </svg>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/leadership" element={<Leadership />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;


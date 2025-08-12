import React from 'react';
import { NavLink } from 'react-router-dom';
import '../css/OuterNavbar.css'; 

const OuterNavbar = () => {
  return (
    <nav className="student-nav-container p-1 shadow-sm bg-light w-100 overflow-auto" 
    style={{fontSize: '14px', borderRadius: '10px',scrollbarWidth: 'none',msOverflowStyle: 'none'}}>
      <ul className="nav nav-pills flex-nowrap ">
        <li className="nav-item">
          <NavLink to="/student/profile" className="nav-link">Student Profile</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments" className="nav-link">Payments</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/transport" className="nav-link">Transport</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/academics" className="nav-link">Academics</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/alerts" className="nav-link">Alerts</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/history" className="nav-link">History</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/allotment" className="nav-link">Room Allotment</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/IssueForms" className="nav-link">IssueForms</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/Certificates" className="nav-link">Certificates</NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default OuterNavbar;
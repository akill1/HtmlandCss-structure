import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import '../css/Payment.css'; // Assuming you have a CSS file for styling

export const Payments = () => {
  return (
    <div>
      <h1 style={{ fontSize: '22px' }}>Payments</h1>
      <p>Manage your payments here. You can view and manage various payment-related tasks.</p>
      {/* Sub-Tab Navigation for the Payments Section */}
      <ul className="nav nav-tabs flex-nowrap overflow-auto w-100 payment-sub-tabs" style={{fontSize: '14px',scrollbarWidth: 'none',msOverflowStyle: 'none'}}>
        <li className="nav-item">
          <NavLink to="/student/payments" className="nav-link" end>Payments</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/cancellation" className="nav-link">Cancellation</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/concession" className="nav-link">Concession</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/pm-issue" className="nav-link text-nowrap">PM Issue</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/fee-installments" className="nav-link text-nowrap">Fee Installments</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/refunds" className="nav-link">Refunds</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/akash-books" className="nav-link text-nowrap">Akash Books</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/uniform" className="nav-link">Uniform</NavLink>
        </li>
        <li className="nav-item">
          <NavLink to="/student/payments/transfers" className="nav-link">Transfers</NavLink>
        </li>
      </ul>

      {/* The component for the selected sub-route will be rendered here */}
      <div className="mt-3">
        <Outlet />
      </div>
    </div>
  );
};

export default Payments;
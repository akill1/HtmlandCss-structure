import React, { useState } from 'react';
import '../../css/Payment.css'; 
import { CashForm } from '../PaymentTypes/CashForm';
import { DDForm } from '../PaymentTypes/DDForm';


const PaymentFormContent = () => {
  // 1. THE "BRAIN": This state variable remembers the user's choice.
  // It starts with 'cash' as the default.
  const [paymentMethod, setPaymentMethod] = useState('cash');

  // 2. THE "RESULT": This function decides which component to show
  // based on the current value of the 'paymentMethod' state.
  const renderFormContent = () => {
    switch (paymentMethod) {
      case 'cash':
        return <CashForm />;
      case 'dd':
        return <DDForm />;
      // ... other cases
      default:
        return <CashForm />;
    }
  };

  return (
    <div>
      {/* 3. THE "ACTION": When a user clicks a tab, the onClick event
           calls setPaymentMethod() to update the 'brain' with the new choice. */}
      <ul className="nav nav-pills payment-method-pills justify-content-center">
        <li className="nav-item">
          <a className={`nav-link ${paymentMethod === 'cash' ? 'active' : ''}`} href="#" onClick={(e) => { e.preventDefault(); setPaymentMethod('cash'); }}>Cash</a>
        </li>
        <li className="nav-item">
          <a className={`nav-link ${paymentMethod === 'dd' ? 'active' : ''}`} href="#" onClick={(e) => { e.preventDefault(); setPaymentMethod('dd'); }}>DD</a>
        </li>
        <li className="nav-item">
          <a className={`nav-link ${paymentMethod === 'Cheque' ? 'active' : ''}`} href="#" onClick={(e) => { e.preventDefault(); setPaymentMethod('dd'); }}>Cheque</a>
        </li>
        <li className="nav-item">
          <a className={`nav-link ${paymentMethod === 'Credit/Debit/Card' ? 'active' : ''}`} href="#" onClick={(e) => { e.preventDefault(); setPaymentMethod('dd'); }}>Credit/Debit/Card</a>
        </li>
      </ul>

      {/* The result of the 'renderFormContent' function is displayed here */}
      <div className="payment-method-content-area mt-4">
        {renderFormContent()}
      </div>
    </div>
  );
};

export default PaymentFormContent;
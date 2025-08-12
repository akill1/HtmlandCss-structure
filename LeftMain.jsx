import { Navigate, Route, Routes } from 'react-router-dom';
import '../css/LeftMain.css';
import OuterNavbar from './OuterNavbar';
import StudentProfile from './StudentProfile';
import { Payments } from './Payments';
import PaymentFormContent from './SubComponents/PaymentFormContent';
import Cancellation from './SubComponents/Cancellation';
import { Concession } from './SubComponents/Cancession';


export const LeftMain = () => {
  return (
    <div className="left_main p-2">
      <div className="container">
        <OuterNavbar />
        <div className="mt-3 p-3  border-top-0 bg-white">
          <Routes>
            <Route path="/student" element={<Navigate to="/student/profile" replace />} />
            <Route path="/student/profile" element={<StudentProfile />} />
            <Route path="/student/payments/*" element={<Payments />}>
              <Route index element={<PaymentFormContent />} />
              <Route path="cancellation" element={<Cancellation />} />
              <Route path="concession" element={<Concession />} />
              <Route path="pm-issue" element={<div>PM Issue Page Content</div>} />
              <Route path="fee-installments" element={<div>Fee Installments Page Content</div>} />
              <Route path="refunds" element={<div>Refunds Page Content</div>} />
              <Route path="akash-books" element={<div>Akash Books Page Content</div>} />
              <Route path="uniform" element={<div>Uniform Page Content</div>} />
              <Route path="transfers" element={<div>Transfers Page Content</div>} />
            </Route>


            {/* THIS IS THE CHANGE: Add '/*' to the path */}
            <Route path="/student/payments/*" element={<Payments />} />

            <Route path="/student/transport" element={<div>Transport Page</div>} />
            <Route path="/student/academics" element={<div>Academics Page</div>} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
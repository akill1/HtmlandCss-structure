// MainContent.jsx

// import React from 'react';
// import { Routes, Route, Navigate } from 'react-router-dom';
import { LeftMain } from './LeftMain';
import '../css/MainContent.css'; // Custom styles for MainContent
import { RightProfile } from './RIghtProfile';
import { Navigate, Route, Routes } from 'react-router-dom';
import OuterNavbar from './OuterNavbar';
import StudentProfile from './StudentProfile';
import { Payments } from './Payments';


function MainContent() {
  return (
    <div className="main_content gap-3">
      <LeftMain/>
      <RightProfile/>
    </div>
  );
}

export default MainContent;







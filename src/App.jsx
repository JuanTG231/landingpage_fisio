import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LinksPage from './pages/LinksPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/links" element={<LinksPage />} />
    </Routes>
  );
}

export default App;

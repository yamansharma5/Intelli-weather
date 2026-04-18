import React from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import { WeatherProvider } from './context/WeatherContext';

export default function App() {
  return (
    
      <div className="min-h-screen bg-[#0a0f1e]">
        
        <HomePage />
      </div>
    
  );
}
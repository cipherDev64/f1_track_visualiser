import React from 'react';
import { TrackProvider } from './context/TrackContext';
import TrackMap from './components/TrackMap';
import Dashboard from './components/Dashboard';
import './index.css';

function AppContent() {
  return (
    <main className="app-container">
      <Dashboard />
      <TrackMap />
    </main>
  );
}

function App() {
  return (
    <TrackProvider>
      <AppContent />
    </TrackProvider>
  );
}

export default App;

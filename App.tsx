import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import LessonView from './components/learning/LessonView';
import NeuroMonitor from './components/dashboard/NeuroMonitor';
import { NeuroProvider } from './context/NeuroContext';

// Simple Dashboard Wrapper for the MVP to show both views
const DashboardView = () => {
  return (
    <div className="h-full flex flex-col lg:flex-row">
      <div className="flex-1 h-full overflow-hidden">
        <LessonView />
      </div>
      <div className="w-full lg:w-96 p-4 lg:border-l border-slate-800 bg-slate-900/50 overflow-y-auto">
        <NeuroMonitor />
        
        <div className="mt-6 p-4 rounded-xl border border-slate-700 bg-slate-800/50">
          <h3 className="text-sm font-bold text-slate-300 mb-2">System Status</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Headset</span>
              <span className="text-emerald-400">Connected</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Signal Quality</span>
              <span className="text-emerald-400">98%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Latency</span>
              <span className="text-slate-300">12ms</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
           <h3 className="text-sm font-bold text-slate-300 mb-3">Debug Controls</h3>
           <p className="text-xs text-slate-500 mb-2">
             Hold the "Hold for Stress" button in the monitor to trigger the breathing exercise (simulating high stress > 80).
           </p>
        </div>
      </div>
    </div>
  );
};

const Placeholder = ({ title }: { title: string }) => (
  <div className="flex items-center justify-center h-full text-slate-500">
    {title} - Coming Soon
  </div>
);

const App: React.FC = () => {
  return (
    <NeuroProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DashboardView />} />
            <Route path="learn" element={<DashboardView />} />
            <Route path="profile" element={<Placeholder title="User Profile" />} />
            <Route path="settings" element={<Placeholder title="Settings" />} />
          </Route>
        </Routes>
      </HashRouter>
    </NeuroProvider>
  );
};

export default App;
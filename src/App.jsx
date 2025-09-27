import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { IPRegistration } from './components/IPRegistration';
import { DrawCreation } from './components/DrawCreation';
import { BrowseDraws } from './components/BrowseDraws';
import { MyAssets } from './components/MyAssets';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentView} />;
      case 'register-ip':
        return <IPRegistration onNavigate={setCurrentView} />;
      case 'create-draw':
        return <DrawCreation onNavigate={setCurrentView} />;
      case 'browse-draws':
        return <BrowseDraws onNavigate={setCurrentView} />;
      case 'my-assets':
        return <MyAssets onNavigate={setCurrentView} />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <AppShell currentView={currentView} onNavigate={setCurrentView}>
      <div className="min-h-screen bg-background">
        {renderView()}
      </div>
    </AppShell>
  );
}
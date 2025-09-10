import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { WaterQuality } from './pages/WaterQuality';
import { Predictions } from './pages/Predictions';
import { mockAlerts } from './services/mockData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSidebarOpen(false); // Close sidebar on mobile when tab changes
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'water-quality':
        return <WaterQuality />;
      case 'predictions':
        return <Predictions />;
      case 'surveillance':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Health Surveillance</h2>
            <p className="text-gray-600">Community health monitoring and reporting system coming soon...</p>
          </div>
        );
      case 'map':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Interactive Community Map</h2>
            <p className="text-gray-600">Advanced mapping interface with real-time data visualization coming soon...</p>
          </div>
        );
      case 'alerts':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Alert Management</h2>
            <p className="text-gray-600">Comprehensive alert management and response system coming soon...</p>
          </div>
        );
      case 'communities':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Community Management</h2>
            <p className="text-gray-600">Community profiles and health worker management coming soon...</p>
          </div>
        );
      case 'mobile-reports':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Mobile Reports</h2>
            <p className="text-gray-600">Mobile app integration and SMS reporting system coming soon...</p>
          </div>
        );
      case 'education':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Health Education</h2>
            <p className="text-gray-600">Multilingual health education modules and awareness campaigns coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">System Settings</h2>
            <p className="text-gray-600">Configuration and administration panel coming soon...</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  const activeAlerts = mockAlerts.filter(alert => alert.status === 'active').length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuToggle={handleMenuToggle} activeAlerts={activeAlerts} />
      
      <div className="flex">
        <Sidebar 
          isOpen={sidebarOpen} 
          activeTab={activeTab} 
          onTabChange={handleTabChange} 
        />
        
        <main className="flex-1 lg:ml-64">
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
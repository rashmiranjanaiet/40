import React from 'react';
import { StatsGrid } from '../components/Dashboard/StatsGrid';
import { RecentAlerts } from '../components/Dashboard/RecentAlerts';
import { CommunityMap } from '../components/Dashboard/CommunityMap';
import { mockDashboardStats, mockAlerts, mockMapMarkers } from '../services/mockData';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Health Surveillance Dashboard</h1>
        <p className="text-blue-100">
          Real-time monitoring of water-borne diseases across Northeastern India communities
        </p>
        <div className="mt-4 flex items-center space-x-6 text-sm">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
            <span>System Online</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-2"></div>
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>

      {/* Statistics Grid */}
      <StatsGrid stats={mockDashboardStats} />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Community Map - Takes 2 columns */}
        <div className="lg:col-span-2">
          <CommunityMap markers={mockMapMarkers} />
        </div>

        {/* Recent Alerts - Takes 1 column */}
        <div className="lg:col-span-1">
          <RecentAlerts alerts={mockAlerts.slice(0, 5)} />
        </div>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Trends</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">New Reports</span>
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-900">+12%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Water Quality Tests</span>
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-900">+8%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Alert Response Time</span>
              <div className="flex items-center">
                <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                  <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
                <span className="text-sm font-medium text-gray-900">-15%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Health</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">IoT Sensors Online</span>
              <span className="text-sm font-medium text-green-600">89/92 (97%)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Mobile App Users</span>
              <span className="text-sm font-medium text-blue-600">234 Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Data Sync Status</span>
              <span className="text-sm font-medium text-green-600">Real-time</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">AI Model Accuracy</span>
              <span className="text-sm font-medium text-purple-600">87.3%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
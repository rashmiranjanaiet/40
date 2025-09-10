import React from 'react';
import { WaterQualityDashboard } from '../components/WaterQuality/WaterQualityDashboard';
import { mockWaterQualityReports } from '../services/mockData';

export const WaterQuality: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Water Quality Monitoring</h1>
        <p className="text-cyan-100">
          Real-time monitoring and analysis of water sources across monitored communities
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">pH Range</div>
            <div className="text-cyan-200">6.5 - 8.5 (Safe)</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Turbidity</div>
            <div className="text-cyan-200">≤ 5 NTU (Safe)</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Bacterial Count</div>
            <div className="text-cyan-200">0 CFU/ml (Safe)</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Chlorine</div>
            <div className="text-cyan-200">0.2 - 0.5 mg/L</div>
          </div>
        </div>
      </div>

      {/* Water Quality Dashboard */}
      <WaterQualityDashboard reports={mockWaterQualityReports} />
    </div>
  );
};
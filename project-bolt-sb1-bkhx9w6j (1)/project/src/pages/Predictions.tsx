import React from 'react';
import { PredictionDashboard } from '../components/Predictions/PredictionDashboard';
import { mockOutbreakPredictions } from '../services/mockData';

export const Predictions: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">AI Outbreak Predictions</h1>
        <p className="text-purple-100">
          Machine learning-powered early warning system for water-borne disease outbreaks
        </p>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Prediction Model</div>
            <div className="text-purple-200">Random Forest + LSTM</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Data Sources</div>
            <div className="text-purple-200">Health + Weather + Water Quality</div>
          </div>
          <div className="bg-white/10 rounded-lg p-3">
            <div className="font-semibold">Update Frequency</div>
            <div className="text-purple-200">Every 6 hours</div>
          </div>
        </div>
      </div>

      {/* Predictions Dashboard */}
      <PredictionDashboard predictions={mockOutbreakPredictions} />
    </div>
  );
};
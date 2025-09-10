import React from 'react';
import { TrendingUp, Brain, Target, AlertTriangle, MapPin, Calendar } from 'lucide-react';
import type { OutbreakPrediction } from '../../types';

interface PredictionDashboardProps {
  predictions: OutbreakPrediction[];
}

export const PredictionDashboard: React.FC<PredictionDashboardProps> = ({ predictions }) => {
  const getRiskColor = (riskLevel: OutbreakPrediction['riskLevel']) => {
    switch (riskLevel) {
      case 'critical': return 'text-red-600 bg-red-100 border-red-200';
      case 'high': return 'text-orange-600 bg-orange-100 border-orange-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-100 border-green-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-green-600';
    if (confidence >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const highRiskCount = predictions.filter(p => p.riskLevel === 'high' || p.riskLevel === 'critical').length;
  const avgConfidence = predictions.length > 0 
    ? Math.round(predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Predictions</p>
              <p className="text-2xl font-bold text-gray-900">{predictions.length}</p>
              <p className="text-sm text-gray-500">Communities analyzed</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">High Risk Areas</p>
              <p className="text-2xl font-bold text-red-600">{highRiskCount}</p>
              <p className="text-sm text-gray-500">Require immediate attention</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Confidence</p>
              <p className={`text-2xl font-bold ${getConfidenceColor(avgConfidence)}`}>
                {avgConfidence}%
              </p>
              <p className="text-sm text-gray-500">Model accuracy</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Target className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Predictions List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">AI Outbreak Predictions</h3>
          <p className="text-sm text-gray-600">Machine learning-powered risk assessments for water-borne disease outbreaks</p>
        </div>

        <div className="divide-y divide-gray-200">
          {predictions.length === 0 ? (
            <div className="px-6 py-8 text-center">
              <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No predictions available</p>
              <p className="text-sm text-gray-400">AI models are analyzing current data</p>
            </div>
          ) : (
            predictions.map((prediction) => (
              <div key={prediction.id} className="px-6 py-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-1" />
                        {prediction.location.village}, {prediction.location.district}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        Predicted: {new Date(prediction.predictedDate).toLocaleDateString()}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 mb-3">
                      <span className={`
                        inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border
                        ${getRiskColor(prediction.riskLevel)}
                      `}>
                        {prediction.riskLevel.toUpperCase()} RISK
                      </span>
                      <span className={`text-sm font-medium ${getConfidenceColor(prediction.confidence)}`}>
                        {prediction.confidence}% Confidence
                      </span>
                    </div>
                  </div>
                </div>

                {/* Risk Factors */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Key Risk Factors</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {prediction.factors.map((factor, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <span className="text-sm text-gray-700">{factor.factor}</span>
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${factor.weight * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-500">
                            {Math.round(factor.weight * 100)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Recommended Actions</h4>
                  <ul className="space-y-1">
                    {prediction.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        <span className="text-sm text-gray-700">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Generated: {new Date(prediction.generatedAt).toLocaleString()}</span>
                    <div className="flex items-center space-x-4">
                      <button className="text-blue-600 hover:text-blue-800 font-medium">
                        View Details
                      </button>
                      <button className="text-green-600 hover:text-green-800 font-medium">
                        Create Alert
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
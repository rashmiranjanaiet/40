import React from 'react';
import { MapPin, AlertTriangle, Droplets, Users, TrendingUp } from 'lucide-react';
import type { MapMarker } from '../../types';

interface CommunityMapProps {
  markers: MapMarker[];
}

export const CommunityMap: React.FC<CommunityMapProps> = ({ markers }) => {
  const getMarkerIcon = (type: MapMarker['type']) => {
    switch (type) {
      case 'health_report': return AlertTriangle;
      case 'water_source': return Droplets;
      case 'community': return Users;
      case 'prediction': return TrendingUp;
      default: return MapPin;
    }
  };

  const getMarkerColor = (severity?: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  // Simulated map view - in a real app, this would be an actual map component
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Community Health Map</h3>
        <p className="text-sm text-gray-600">Real-time health surveillance across NER communities</p>
      </div>
      
      <div className="relative h-96 bg-gradient-to-br from-green-50 to-blue-50 overflow-hidden">
        {/* Simulated map background */}
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            {/* Simulated geographical features */}
            <path d="M50,50 Q150,30 250,60 T350,80" stroke="#10b981" strokeWidth="3" fill="none" opacity="0.6" />
            <path d="M30,150 Q130,120 230,140 T330,160" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.6" />
            <circle cx="100" cy="100" r="20" fill="#10b981" opacity="0.3" />
            <circle cx="200" cy="150" r="15" fill="#3b82f6" opacity="0.3" />
            <circle cx="300" cy="120" r="25" fill="#10b981" opacity="0.3" />
          </svg>
        </div>

        {/* Map markers */}
        <div className="absolute inset-0 p-4">
          {markers.map((marker, index) => {
            const Icon = getMarkerIcon(marker.type);
            const colorClass = getMarkerColor(marker.severity);
            
            // Simulate positioning based on coordinates
            const x = (marker.coordinates.lng + 180) * (100 / 360);
            const y = (90 - marker.coordinates.lat) * (100 / 180);
            
            return (
              <div
                key={marker.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                style={{
                  left: `${Math.max(10, Math.min(90, x))}%`,
                  top: `${Math.max(10, Math.min(90, y))}%`
                }}
              >
                <div className={`
                  w-8 h-8 rounded-full ${colorClass} flex items-center justify-center
                  shadow-lg group-hover:scale-110 transition-transform
                `}>
                  <Icon className="h-4 w-4 text-white" />
                </div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-gray-900 text-white text-xs rounded-lg px-3 py-2 whitespace-nowrap">
                    <div className="font-medium">{marker.title}</div>
                    <div className="text-gray-300">{marker.description}</div>
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Map legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-lg p-3">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Legend</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Critical Alert</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span>High Risk</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2 text-xs">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span>Low Risk</span>
            </div>
          </div>
        </div>

        {/* Map controls */}
        <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-2">
          <div className="flex flex-col space-y-1">
            <button className="p-2 hover:bg-gray-100 rounded text-gray-600">
              <span className="text-lg font-bold">+</span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded text-gray-600">
              <span className="text-lg font-bold">−</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
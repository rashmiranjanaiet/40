import React from 'react';
import { 
  Users, 
  AlertTriangle, 
  Droplets, 
  TrendingUp, 
  Shield, 
  MapPin,
  Activity,
  Target
} from 'lucide-react';
import type { DashboardStats } from '../../types';

interface StatsGridProps {
  stats: DashboardStats;
}

export const StatsGrid: React.FC<StatsGridProps> = ({ stats }) => {
  const statItems = [
    {
      label: 'Total Health Reports',
      value: stats.totalReports.toLocaleString(),
      icon: Activity,
      color: 'bg-blue-500',
      change: '+12%',
      changeType: 'positive' as const
    },
    {
      label: 'Active Alerts',
      value: stats.activeAlerts.toString(),
      icon: AlertTriangle,
      color: 'bg-red-500',
      change: '-8%',
      changeType: 'negative' as const
    },
    {
      label: 'Communities Monitored',
      value: stats.communitiesMonitored.toString(),
      icon: Users,
      color: 'bg-green-500',
      change: '+5%',
      changeType: 'positive' as const
    },
    {
      label: 'Water Sources Tracked',
      value: stats.waterSourcesMonitored.toString(),
      icon: Droplets,
      color: 'bg-cyan-500',
      change: '+3%',
      changeType: 'positive' as const
    },
    {
      label: 'High-Risk Communities',
      value: stats.riskyCommunities.toString(),
      icon: Shield,
      color: 'bg-orange-500',
      change: '-15%',
      changeType: 'negative' as const
    },
    {
      label: 'Recent Outbreaks',
      value: stats.recentOutbreaks.toString(),
      icon: TrendingUp,
      color: 'bg-purple-500',
      change: '-25%',
      changeType: 'negative' as const
    },
    {
      label: 'Active Health Workers',
      value: stats.healthWorkersActive.toString(),
      icon: MapPin,
      color: 'bg-indigo-500',
      change: '+7%',
      changeType: 'positive' as const
    },
    {
      label: 'Prediction Accuracy',
      value: `${stats.predictionAccuracy}%`,
      icon: Target,
      color: 'bg-emerald-500',
      change: '+2%',
      changeType: 'positive' as const
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {statItems.map((item, index) => {
        const Icon = item.icon;
        
        return (
          <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-600 mb-1">
                  {item.label}
                </p>
                <p className="text-2xl font-bold text-gray-900 mb-2">
                  {item.value}
                </p>
                <div className="flex items-center">
                  <span className={`
                    text-sm font-medium
                    ${item.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}
                  `}>
                    {item.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-1">
                    vs last month
                  </span>
                </div>
              </div>
              <div className={`
                flex items-center justify-center w-12 h-12 rounded-lg ${item.color}
              `}>
                <Icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
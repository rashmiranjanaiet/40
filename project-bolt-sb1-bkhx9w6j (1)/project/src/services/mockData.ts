import type { 
  DashboardStats, 
  Alert, 
  MapMarker, 
  WaterQualityReport, 
  OutbreakPrediction,
  HealthReport,
  Community
} from '../types';

// Mock dashboard statistics
export const mockDashboardStats: DashboardStats = {
  totalReports: 1247,
  activeAlerts: 8,
  communitiesMonitored: 156,
  waterSourcesMonitored: 89,
  riskyCommunities: 12,
  recentOutbreaks: 3,
  healthWorkersActive: 234,
  predictionAccuracy: 87
};

// Mock alerts data
export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'outbreak_detected',
    severity: 'critical',
    title: 'Diarrhea Outbreak Detected',
    message: 'Unusual clustering of diarrhea cases reported in Mawlynnong village. 15 cases in the last 48 hours.',
    location: {
      village: 'Mawlynnong',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.2993, lng: 91.8854 }
    },
    recipients: ['district_health_officer', 'local_asha_workers'],
    status: 'active',
    createdAt: '2024-01-15T08:30:00Z',
    relatedReports: ['hr_001', 'hr_002']
  },
  {
    id: '2',
    type: 'water_contamination',
    severity: 'high',
    title: 'Water Source Contamination',
    message: 'High bacterial count detected in community well. pH level below safe standards.',
    location: {
      village: 'Cherrapunji',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.2747, lng: 91.7323 }
    },
    recipients: ['water_quality_team', 'village_head'],
    status: 'acknowledged',
    createdAt: '2024-01-15T06:15:00Z',
    acknowledgedAt: '2024-01-15T07:00:00Z',
    relatedReports: ['wq_003']
  },
  {
    id: '3',
    type: 'prediction_high_risk',
    severity: 'medium',
    title: 'High Risk Prediction',
    message: 'AI model predicts 78% chance of cholera outbreak in next 7 days based on current conditions.',
    location: {
      village: 'Shillong',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.5788, lng: 91.8933 }
    },
    recipients: ['health_officials', 'prevention_team'],
    status: 'active',
    createdAt: '2024-01-15T05:45:00Z',
    relatedReports: ['pred_001']
  },
  {
    id: '4',
    type: 'resource_needed',
    severity: 'medium',
    title: 'Medical Supplies Needed',
    message: 'ORS packets and antibiotics running low in Dawki health center.',
    location: {
      village: 'Dawki',
      district: 'West Jaintia Hills',
      coordinates: { lat: 25.1167, lng: 91.7667 }
    },
    recipients: ['supply_chain', 'district_medical_officer'],
    status: 'resolved',
    createdAt: '2024-01-14T14:20:00Z',
    resolvedAt: '2024-01-15T09:30:00Z',
    relatedReports: []
  }
];

// Mock map markers
export const mockMapMarkers: MapMarker[] = [
  {
    id: 'm1',
    type: 'health_report',
    coordinates: { lat: 25.2993, lng: 91.8854 },
    severity: 'critical',
    title: 'Diarrhea Outbreak',
    description: '15 cases reported in Mawlynnong',
    data: {}
  },
  {
    id: 'm2',
    type: 'water_source',
    coordinates: { lat: 25.2747, lng: 91.7323 },
    severity: 'high',
    title: 'Contaminated Well',
    description: 'High bacterial count detected',
    data: {}
  },
  {
    id: 'm3',
    type: 'community',
    coordinates: { lat: 25.5788, lng: 91.8933 },
    severity: 'medium',
    title: 'Shillong Community',
    description: '12,000 residents monitored',
    data: {}
  },
  {
    id: 'm4',
    type: 'prediction',
    coordinates: { lat: 25.1167, lng: 91.7667 },
    severity: 'high',
    title: 'High Risk Prediction',
    description: '78% outbreak probability',
    data: {}
  }
];

// Mock water quality reports
export const mockWaterQualityReports: WaterQualityReport[] = [
  {
    id: 'wq_001',
    sourceId: 'ws_001',
    sourceName: 'Community Well #1',
    sourceType: 'well',
    location: {
      village: 'Mawlynnong',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.2993, lng: 91.8854 }
    },
    parameters: {
      ph: 6.2,
      turbidity: 8.5,
      bacterialCount: 150,
      chlorine: 0.1,
      temperature: 22.5
    },
    testDate: '2024-01-15T10:00:00Z',
    testMethod: 'manual',
    status: 'unsafe',
    reportedBy: 'ASHA Worker - Priya Devi',
    notes: 'High bacterial count, immediate action required'
  },
  {
    id: 'wq_002',
    sourceId: 'ws_002',
    sourceName: 'Borehole #3',
    sourceType: 'borehole',
    location: {
      village: 'Cherrapunji',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.2747, lng: 91.7323 }
    },
    parameters: {
      ph: 7.2,
      turbidity: 2.1,
      bacterialCount: 0,
      chlorine: 0.5,
      temperature: 20.8
    },
    testDate: '2024-01-15T09:30:00Z',
    testMethod: 'iot_sensor',
    status: 'safe',
    reportedBy: 'IoT Sensor Network',
    notes: 'All parameters within safe limits'
  },
  {
    id: 'wq_003',
    sourceId: 'ws_003',
    sourceName: 'River Water Point',
    sourceType: 'river',
    location: {
      village: 'Dawki',
      district: 'West Jaintia Hills',
      coordinates: { lat: 25.1167, lng: 91.7667 }
    },
    parameters: {
      ph: 5.8,
      turbidity: 15.2,
      bacterialCount: 300,
      chlorine: 0.0,
      temperature: 24.1
    },
    testDate: '2024-01-15T08:15:00Z',
    testMethod: 'lab_analysis',
    status: 'critical',
    reportedBy: 'District Lab Technician',
    notes: 'Extremely high contamination levels, source should be closed immediately'
  },
  {
    id: 'wq_004',
    sourceId: 'ws_004',
    sourceName: 'Hand Pump #7',
    sourceType: 'borehole',
    location: {
      village: 'Shillong',
      district: 'East Khasi Hills',
      coordinates: { lat: 25.5788, lng: 91.8933 }
    },
    parameters: {
      ph: 7.8,
      turbidity: 1.2,
      bacterialCount: 5,
      chlorine: 0.3,
      temperature: 19.5
    },
    testDate: '2024-01-15T07:45:00Z',
    testMethod: 'manual',
    status: 'caution',
    reportedBy: 'Village Volunteer - Ravi Kumar',
    notes: 'Slight bacterial presence, monitor closely'
  }
];

// Mock outbreak predictions
export const mockOutbreakPredictions: OutbreakPrediction[] = [
  {
    id: 'pred_001',
    location: {
      village: 'Tura',
      district: 'West Garo Hills',
      coordinates: { lat: 25.5138, lng: 90.2206 }
    },
    riskLevel: 'critical',
    confidence: 89,
    predictedDate: '2024-01-22T00:00:00Z',
    factors: [
      {
        factor: 'Monsoon season peak',
        weight: 0.35,
        description: 'Heavy rainfall increases contamination risk'
      },
      {
        factor: 'Recent water contamination',
        weight: 0.28,
        description: 'Multiple water sources showing bacterial growth'
      },
      {
        factor: 'Population density',
        weight: 0.22,
        description: 'High density area with limited sanitation'
      },
      {
        factor: 'Historical outbreak pattern',
        weight: 0.15,
        description: 'Similar conditions led to outbreaks in past 3 years'
      }
    ],
    recommendations: [
      'Deploy emergency water purification tablets',
      'Increase health worker presence in the area',
      'Set up temporary medical camps',
      'Conduct immediate community health education',
      'Monitor water sources daily'
    ],
    generatedAt: '2024-01-15T12:00:00Z'
  },
  {
    id: 'pred_002',
    location: {
      village: 'Jowai',
      district: 'West Jaintia Hills',
      coordinates: { lat: 25.4522, lng: 92.1956 }
    },
    riskLevel: 'high',
    confidence: 76,
    predictedDate: '2024-01-25T00:00:00Z',
    factors: [
      {
        factor: 'Seasonal migration patterns',
        weight: 0.30,
        description: 'Increased population movement during harvest season'
      },
      {
        factor: 'Water storage practices',
        weight: 0.25,
        description: 'Inadequate water storage leading to contamination'
      },
      {
        factor: 'Sanitation infrastructure',
        weight: 0.25,
        description: 'Limited toilet facilities in remote areas'
      },
      {
        factor: 'Weather conditions',
        weight: 0.20,
        description: 'Temperature and humidity favorable for bacterial growth'
      }
    ],
    recommendations: [
      'Improve water storage education programs',
      'Distribute water purification kits',
      'Enhance sanitation facilities',
      'Increase surveillance activities'
    ],
    generatedAt: '2024-01-15T11:30:00Z'
  },
  {
    id: 'pred_003',
    location: {
      village: 'Nongpoh',
      district: 'Ri-Bhoi',
      coordinates: { lat: 25.8497, lng: 91.8847 }
    },
    riskLevel: 'medium',
    confidence: 64,
    predictedDate: '2024-01-28T00:00:00Z',
    factors: [
      {
        factor: 'Market day gatherings',
        weight: 0.40,
        description: 'Weekly markets increase social contact and transmission risk'
      },
      {
        factor: 'Food handling practices',
        weight: 0.35,
        description: 'Street food vendors with limited hygiene measures'
      },
      {
        factor: 'Water quality fluctuation',
        weight: 0.25,
        description: 'Intermittent water supply affecting quality'
      }
    ],
    recommendations: [
      'Educate food vendors on hygiene practices',
      'Provide hand sanitization stations at markets',
      'Monitor water supply consistency',
      'Conduct food safety inspections'
    ],
    generatedAt: '2024-01-15T10:45:00Z'
  }
];

// Mock health reports
export const mockHealthReports: HealthReport[] = [
  {
    id: 'hr_001',
    reporterId: 'asha_001',
    reporterName: 'Priya Devi',
    reporterType: 'asha_worker',
    location: {
      village: 'Mawlynnong',
      district: 'East Khasi Hills',
      state: 'Meghalaya',
      coordinates: { lat: 25.2993, lng: 91.8854 }
    },
    symptoms: [
      {
        id: 's1',
        name: 'Diarrhea',
        nameLocal: 'পেট খারাপ',
        category: 'gastrointestinal',
        severity: 4,
        duration: '2-3 days',
        affectedCount: 8
      },
      {
        id: 's2',
        name: 'Vomiting',
        nameLocal: 'বমি',
        category: 'gastrointestinal',
        severity: 3,
        duration: '1-2 days',
        affectedCount: 5
      },
      {
        id: 's3',
        name: 'Fever',
        nameLocal: 'জ্বর',
        category: 'fever',
        severity: 3,
        duration: '2-4 days',
        affectedCount: 7
      }
    ],
    patientCount: 15,
    severity: 'critical',
    reportDate: '2024-01-15T08:30:00Z',
    status: 'verified',
    notes: 'Rapid onset, affecting multiple families in same locality. Suspected water contamination.',
    language: 'en'
  }
];

// Mock communities
export const mockCommunities: Community[] = [
  {
    id: 'comm_001',
    name: 'Mawlynnong',
    district: 'East Khasi Hills',
    state: 'Meghalaya',
    population: 95,
    coordinates: { lat: 25.2993, lng: 91.8854 },
    vulnerabilityScore: 85,
    lastOutbreak: '2023-08-15',
    waterSources: ['ws_001', 'ws_002'],
    healthWorkers: ['asha_001', 'vol_003'],
    contactPerson: {
      name: 'John Syiem',
      phone: '+91-9876543210',
      role: 'Village Headman'
    }
  },
  {
    id: 'comm_002',
    name: 'Cherrapunji',
    district: 'East Khasi Hills',
    state: 'Meghalaya',
    population: 10800,
    coordinates: { lat: 25.2747, lng: 91.7323 },
    vulnerabilityScore: 62,
    waterSources: ['ws_003', 'ws_004', 'ws_005'],
    healthWorkers: ['asha_002', 'asha_003', 'vol_001'],
    contactPerson: {
      name: 'Mary Lyngdoh',
      phone: '+91-9876543211',
      role: 'Block Development Officer'
    }
  }
];
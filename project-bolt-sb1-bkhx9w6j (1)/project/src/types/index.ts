// Core data types for the Smart Health Surveillance System

export interface HealthReport {
  id: string;
  reporterId: string;
  reporterName: string;
  reporterType: 'asha_worker' | 'volunteer' | 'villager' | 'health_official';
  location: {
    village: string;
    district: string;
    state: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  symptoms: Symptom[];
  patientCount: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  reportDate: string;
  status: 'pending' | 'verified' | 'investigating' | 'resolved';
  notes?: string;
  language: string;
}

export interface Symptom {
  id: string;
  name: string;
  nameLocal: string;
  category: 'gastrointestinal' | 'fever' | 'dehydration' | 'other';
  severity: 1 | 2 | 3 | 4 | 5;
  duration: string;
  affectedCount: number;
}

export interface WaterQualityReport {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceType: 'well' | 'borehole' | 'river' | 'pond' | 'tap' | 'other';
  location: {
    village: string;
    district: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  parameters: {
    ph: number;
    turbidity: number;
    bacterialCount: number;
    chlorine: number;
    temperature: number;
  };
  testDate: string;
  testMethod: 'manual' | 'iot_sensor' | 'lab_analysis';
  status: 'safe' | 'caution' | 'unsafe' | 'critical';
  reportedBy: string;
  notes?: string;
}

export interface OutbreakPrediction {
  id: string;
  location: {
    village: string;
    district: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  confidence: number; // 0-100
  predictedDate: string;
  factors: PredictionFactor[];
  recommendations: string[];
  generatedAt: string;
}

export interface PredictionFactor {
  factor: string;
  weight: number;
  description: string;
}

export interface Alert {
  id: string;
  type: 'outbreak_detected' | 'water_contamination' | 'prediction_high_risk' | 'resource_needed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  location: {
    village: string;
    district: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  recipients: string[];
  status: 'active' | 'acknowledged' | 'resolved';
  createdAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
  relatedReports: string[];
}

export interface Community {
  id: string;
  name: string;
  district: string;
  state: string;
  population: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  vulnerabilityScore: number; // 0-100
  lastOutbreak?: string;
  waterSources: string[];
  healthWorkers: string[];
  contactPerson: {
    name: string;
    phone: string;
    role: string;
  };
}

export interface HealthWorker {
  id: string;
  name: string;
  type: 'asha_worker' | 'anm' | 'doctor' | 'volunteer';
  phone: string;
  email?: string;
  assignedCommunities: string[];
  languages: string[];
  isActive: boolean;
  lastActive: string;
}

export interface EducationModule {
  id: string;
  title: string;
  titleLocal: string;
  category: 'hygiene' | 'water_safety' | 'symptom_recognition' | 'prevention';
  content: string;
  contentLocal: string;
  language: string;
  mediaType: 'text' | 'audio' | 'video' | 'interactive';
  mediaUrl?: string;
  duration: number; // in minutes
  targetAudience: 'general' | 'health_workers' | 'children' | 'pregnant_women';
  isOfflineAvailable: boolean;
}

export interface DashboardStats {
  totalReports: number;
  activeAlerts: number;
  communitiesMonitored: number;
  waterSourcesMonitored: number;
  riskyCommunities: number;
  recentOutbreaks: number;
  healthWorkersActive: number;
  predictionAccuracy: number;
}

export interface MapMarker {
  id: string;
  type: 'health_report' | 'water_source' | 'community' | 'alert' | 'prediction';
  coordinates: {
    lat: number;
    lng: number;
  };
  severity?: 'low' | 'medium' | 'high' | 'critical';
  status?: string;
  title: string;
  description: string;
  data: any;
}

export interface Language {
  code: string;
  name: string;
  nativeName: string;
  isSupported: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'health_official' | 'asha_worker' | 'volunteer';
  district?: string;
  state?: string;
  permissions: string[];
  language: string;
  isActive: boolean;
  lastLogin: string;
}
# Backend Services

## Overview

The backend services provide the core functionality for the Smart Health Surveillance system, including data processing, API endpoints, authentication, and integration with external services.

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    API Gateway                              │
├─────────────────────────────────────────────────────────────┤
│  Authentication  │  Rate Limiting  │  Request Routing      │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                  Microservices                              │
├─────────────────────────────────────────────────────────────┤
│  Health Service  │  Water Service  │  Alert Service  │  AI  │
└─────────────────────────────────────────────────────────────┘
                              │
┌─────────────────────────────────────────────────────────────┐
│                  Data Layer                                 │
├─────────────────────────────────────────────────────────────┤
│  Supabase (PostgreSQL)  │  Redis Cache  │  File Storage    │
└─────────────────────────────────────────────────────────────┘
```

## Services

### 1. Health Surveillance Service
- Process health reports from field workers
- Validate and normalize health data
- Detect anomalies and patterns
- Generate health insights and trends

### 2. Water Quality Service
- Collect and process IoT sensor data
- Handle manual water quality test results
- Monitor water source status
- Generate water quality alerts

### 3. Alert Management Service
- Process and route alerts
- Apply business rules and thresholds
- Manage notification preferences
- Track alert lifecycle

### 4. AI/ML Prediction Service
- Run outbreak prediction models
- Analyze historical patterns
- Generate risk assessments
- Provide recommendations

### 5. User Management Service
- Handle authentication and authorization
- Manage user profiles and roles
- Track user activities
- Provide audit trails

## API Endpoints

### Health Reports
```
GET    /api/health/reports          # List health reports
POST   /api/health/reports          # Create new report
GET    /api/health/reports/:id      # Get specific report
PUT    /api/health/reports/:id      # Update report
DELETE /api/health/reports/:id      # Delete report
```

### Water Quality
```
GET    /api/water/sources           # List water sources
POST   /api/water/sources           # Add new source
GET    /api/water/reports           # List quality reports
POST   /api/water/reports           # Submit quality report
GET    /api/water/sensors/:id/data  # Get sensor data
```

### Alerts
```
GET    /api/alerts                  # List alerts
POST   /api/alerts                  # Create alert
PUT    /api/alerts/:id/acknowledge  # Acknowledge alert
PUT    /api/alerts/:id/resolve      # Resolve alert
GET    /api/alerts/stats            # Alert statistics
```

### Predictions
```
GET    /api/predictions             # List predictions
POST   /api/predictions/generate    # Generate new prediction
GET    /api/predictions/:id         # Get specific prediction
GET    /api/predictions/accuracy    # Model accuracy metrics
```

### Communities
```
GET    /api/communities             # List communities
POST   /api/communities             # Add community
GET    /api/communities/:id         # Get community details
PUT    /api/communities/:id         # Update community
GET    /api/communities/:id/health  # Community health status
```

## Data Models

### Health Report
```typescript
interface HealthReport {
  id: string;
  reporterId: string;
  reporterType: 'asha_worker' | 'volunteer' | 'villager';
  location: Location;
  symptoms: Symptom[];
  patientCount: number;
  severity: 'low' | 'medium' | 'high' | 'critical';
  reportDate: string;
  status: 'pending' | 'verified' | 'investigating' | 'resolved';
  notes?: string;
}
```

### Water Quality Report
```typescript
interface WaterQualityReport {
  id: string;
  sourceId: string;
  location: Location;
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
}
```

### Alert
```typescript
interface Alert {
  id: string;
  type: 'outbreak_detected' | 'water_contamination' | 'prediction_high_risk';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  location: Location;
  recipients: string[];
  status: 'active' | 'acknowledged' | 'resolved';
  createdAt: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}
```

## Authentication & Authorization

### JWT Token Structure
```json
{
  "sub": "user_id",
  "email": "user@example.com",
  "role": "health_official",
  "permissions": ["read:reports", "write:alerts"],
  "district": "East Khasi Hills",
  "exp": 1640995200
}
```

### Role-Based Access Control
- **Admin**: Full system access
- **Health Official**: District-level access
- **ASHA Worker**: Community-level reporting
- **Volunteer**: Limited reporting access

## Environment Configuration

```env
# Database
DATABASE_URL=postgresql://user:pass@localhost:5432/health_surveillance
REDIS_URL=redis://localhost:6379

# Authentication
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h

# External Services
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
WEATHER_API_KEY=your-weather-api-key

# File Storage
AWS_ACCESS_KEY_ID=your-aws-key
AWS_SECRET_ACCESS_KEY=your-aws-secret
AWS_S3_BUCKET=health-surveillance-files

# Monitoring
SENTRY_DSN=your-sentry-dsn
LOG_LEVEL=info
```

## Development Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Docker (optional)

### Installation
```bash
# Clone repository
git clone https://github.com/your-org/smart-health-surveillance.git
cd smart-health-surveillance/backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Run database migrations
npm run migrate

# Start development server
npm run dev
```

### Docker Setup
```bash
# Build and run with Docker Compose
docker-compose up -d

# Run migrations
docker-compose exec api npm run migrate

# View logs
docker-compose logs -f api
```

## Testing

### Unit Tests
```bash
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

### API Testing
```bash
# Install Newman (Postman CLI)
npm install -g newman

# Run API tests
newman run tests/api/health-surveillance.postman_collection.json
```

## Deployment

### Production Build
```bash
npm run build
npm start
```

### Docker Deployment
```bash
docker build -t health-surveillance-api .
docker run -p 3000:3000 health-surveillance-api
```

### Kubernetes Deployment
```bash
kubectl apply -f k8s/
```

## Monitoring & Logging

### Health Checks
- `GET /health` - Basic health check
- `GET /health/detailed` - Detailed system status
- `GET /metrics` - Prometheus metrics

### Logging
- Structured JSON logging
- Request/response logging
- Error tracking with Sentry
- Performance monitoring

### Metrics
- API response times
- Database query performance
- Alert processing times
- User activity metrics

## Security

### Input Validation
- Request schema validation
- SQL injection prevention
- XSS protection
- Rate limiting

### Data Protection
- Encryption at rest
- Secure password hashing
- Personal data anonymization
- Audit logging

### API Security
- CORS configuration
- Helmet.js security headers
- API versioning
- Request size limits

## Performance Optimization

### Caching Strategy
- Redis for session storage
- API response caching
- Database query caching
- Static file caching

### Database Optimization
- Proper indexing
- Query optimization
- Connection pooling
- Read replicas

### Async Processing
- Background job processing
- Message queues
- Event-driven architecture
- Batch processing

This backend architecture provides a robust, scalable foundation for the health surveillance system while maintaining security and performance standards.
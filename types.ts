export enum RouteType {
  DIRECT = 'DIRECT', // A -> B
  DEVIATION = 'DEVIATION' // A -> C -> B
}

export enum RoadCondition {
  GOOD = 'GOOD',
  DAMAGED = 'DAMAGED', // Cassure
  DESTROYED = 'DESTROYED'
}

export interface Car {
  id: string;
  name: string;
  width: number; // in meters
  maxSpeed: number; // km/h
}

export interface RoadSegment {
  id: string;
  from: string;
  to: string;
  distance: number; // km
  width: number; // meters
  condition: RoadCondition;
  hasObstacles: boolean;
}

export interface SimulationResult {
  isValid: boolean;
  failureReason?: string;
  totalDistance: number;
  estimatedDurationHours: number; // decimal hours
  departureTime: string; // HH:mm
  arrivalTime: string; // HH:mm
  pauseTaken: boolean;
  pauseDuration: number; // minutes
  segments: RoadSegment[];
  logs: string[];
}

export interface DatabaseRecord {
  type: 'MYSQL' | 'ORACLE';
  table: string;
  data: Record<string, any>;
  timestamp: string;
}
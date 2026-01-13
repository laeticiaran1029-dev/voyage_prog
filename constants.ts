import { Car, RoadCondition, RoadSegment } from './types';

export const DEFAULT_CAR: Car = {
  id: 'car-001',
  name: 'Peugeot 3008',
  width: 1.8,
  maxSpeed: 120
};

export const PAUSE_START_HOUR = 10;
export const PAUSE_END_HOUR = 11;

export const DIRECT_ROUTE_SEGMENTS: RoadSegment[] = [
  {
    id: 'seg-ab',
    from: 'A',
    to: 'B',
    distance: 100,
    width: 3.5,
    condition: RoadCondition.GOOD,
    hasObstacles: false
  }
];

export const DEVIATION_ROUTE_SEGMENTS: RoadSegment[] = [
  {
    id: 'seg-ac',
    from: 'A',
    to: 'C',
    distance: 40,
    width: 3.0,
    condition: RoadCondition.GOOD,
    hasObstacles: false
  },
  {
    id: 'seg-cb',
    from: 'C',
    to: 'B',
    distance: 50, // Total 90km (shorter than direct)
    width: 2.5,
    condition: RoadCondition.DAMAGED,
    hasObstacles: true
  }
];
import { Car, RoadCondition, RoadSegment, SimulationResult } from '../types';
import { PAUSE_START_HOUR, PAUSE_END_HOUR } from '../constants';

export const formatTime = (totalHours: number): string => {
  const hours = Math.floor(totalHours);
  const minutes = Math.round((totalHours - hours) * 60);
  // Handle overflow (e.g. 24:30)
  const displayHours = hours % 24;
  return `${displayHours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};

export const parseTime = (timeStr: string): number => {
  const [h, m] = timeStr.split(':').map(Number);
  return h + m / 60;
};

export const calculateTrip = (
  car: Car,
  segments: RoadSegment[],
  startTimeStr: string
): SimulationResult => {
  const startTime = parseTime(startTimeStr);
  let currentTime = startTime;
  let totalDistance = 0;
  let pauseTaken = false;
  let pauseDuration = 0;
  const logs: string[] = [`Départ à ${startTimeStr}`];

  // 1. Check Car vs Road Width Constraints first
  for (const segment of segments) {
    if (car.width > segment.width) {
      return {
        isValid: false,
        failureReason: `La voiture (${car.width}m) est trop large pour la route ${segment.from}-${segment.to} (${segment.width}m).`,
        totalDistance: 0,
        estimatedDurationHours: 0,
        departureTime: startTimeStr,
        arrivalTime: '',
        pauseTaken: false,
        pauseDuration: 0,
        segments,
        logs: [`ECHEC: Route trop étroite.`]
      };
    }
  }

  // 2. Traverse Segments
  for (const segment of segments) {
    totalDistance += segment.distance;
    
    // Calculate Speed based on Condition (Cassure logic)
    let effectiveSpeed = car.maxSpeed;
    
    if (segment.condition === RoadCondition.DAMAGED) {
      effectiveSpeed *= 0.6; // 40% reduction for cracks
      logs.push(`Segment ${segment.from}-${segment.to}: Route cassée. Vitesse réduite à ${effectiveSpeed.toFixed(0)} km/h.`);
    } else if (segment.condition === RoadCondition.DESTROYED) {
      effectiveSpeed *= 0.3; // 70% reduction
      logs.push(`Segment ${segment.from}-${segment.to}: Route détruite. Vitesse très réduite.`);
    } else {
      logs.push(`Segment ${segment.from}-${segment.to}: Route dégagée.`);
    }

    // Time to travel this segment (Distance / Speed)
    const travelTimeHours = segment.distance / effectiveSpeed;
    
    // Check for Pause Window Intersection within this segment
    // We move continuously. If at any point currentTime enters 10:00 - 11:00 range, we wait.
    
    const segmentEndTime = currentTime + travelTimeHours;
    
    // Logic: If we arrive at the pause start or are travelling through it.
    // However, if we START at 10h (or later), prompt implies skipping pause logic or it's already past.
    // Let's implement strict window logic: If [currentTime, segmentEndTime] overlaps [10, 11].
    
    if (!pauseTaken) {
       // Check if we are currently BEFORE the pause window and arrive AFTER/DURING it
       if (currentTime < PAUSE_START_HOUR && segmentEndTime > PAUSE_START_HOUR) {
          // We hit the 10:00 mark. We must pause until 11:00.
          const timeUntilPause = PAUSE_START_HOUR - currentTime;
          logs.push(`Arrivée à l'heure de pause (10h00) après ${(timeUntilPause * 60).toFixed(0)} mins de trajet sur ce segment.`);
          
          logs.push("Pause obligatoire: 10h00 - 11h00.");
          currentTime = PAUSE_END_HOUR; // Jump to 11
          pauseTaken = true;
          pauseDuration = 60;
          
          // Add remaining travel time
          const remainingTravel = travelTimeHours - timeUntilPause;
          currentTime += remainingTravel;
       } 
       // If we start exactly within the window (e.g., 10:30), technically we should wait until 11:00 according to standard logic, 
       // but prompt says "si on part à 10 h par exemple et bah on skip aussi la pause". 
       // We will interpret: If StartTime >= 10, Pause is ignored.
       else if (currentTime >= PAUSE_START_HOUR && currentTime < PAUSE_END_HOUR && startTime < PAUSE_START_HOUR) {
          // This case usually handled by previous block, but covers edge cases.
           logs.push("Pause obligatoire en cours de route.");
           currentTime = PAUSE_END_HOUR + (segmentEndTime - currentTime); 
           pauseTaken = true;
           pauseDuration = 60;
       } else {
         // Just travel
         currentTime += travelTimeHours;
       }
    } else {
      currentTime += travelTimeHours;
    }
  }

  return {
    isValid: true,
    totalDistance,
    estimatedDurationHours: currentTime - startTime,
    departureTime: startTimeStr,
    arrivalTime: formatTime(currentTime),
    pauseTaken,
    pauseDuration,
    segments,
    logs
  };
};
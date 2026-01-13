import React from 'react';
import { RoadSegment, RouteType, RoadCondition } from '../types';
import { CarFront, Coffee } from 'lucide-react';

interface MapVisualizerProps {
  routeType: RouteType;
  segments: RoadSegment[];
  progress: number;
  isPaused: boolean;
}

const MapVisualizer: React.FC<MapVisualizerProps> = ({ routeType, segments, progress, isPaused }) => {
  const isDeviation = routeType === RouteType.DEVIATION;
  const pathDirect = "M 50 150 L 350 150";
  const carPos = getCarPosition(progress, isDeviation);

  return (
    <div className="w-full h-full bg-white relative">
      <svg width="100%" height="100%" viewBox="0 0 400 200" className="absolute inset-0">
        {/* Nodes */}
        <circle cx="50" cy="150" r="4" fill="black" />
        <text x="50" y="170" textAnchor="middle" fontSize="10" fontFamily="Tahoma">A</text>

        <circle cx="350" cy="150" r="4" fill="black" />
        <text x="350" y="170" textAnchor="middle" fontSize="10" fontFamily="Tahoma">B</text>

        <circle cx="200" cy="80" r="4" fill="gray" opacity={isDeviation ? 1 : 0.3} />
        <text x="200" y="65" textAnchor="middle" fontSize="10" fill="gray" opacity={isDeviation ? 1 : 0.5}>C</text>

        {/* Paths */}
        {!isDeviation && (
             <path d={pathDirect} stroke={getConditionColor(segments[0].condition)} strokeWidth="2" fill="none" />
        )}

        {isDeviation && (
          <g>
            <path d="M 50 150 L 200 80" stroke={getConditionColor(segments[0].condition)} strokeWidth="2" fill="none" />
            <path d="M 200 80 L 350 150" stroke={getConditionColor(segments[1].condition)} strokeWidth="2" fill="none" />
            {segments[1].hasObstacles && <circle cx="275" cy="115" r="3" fill="red" />}
          </g>
        )}

        {/* Car */}
        <g transform={`translate(${carPos.x - 10}, ${carPos.y - 10})`}>
             {/* Using a simple rectangle to simulate Java 2D Graphics fillRect */}
             <rect width="20" height="20" fill={isPaused ? "yellow" : "blue"} stroke="black" />
             <text x="10" y="14" textAnchor="middle" fontSize="8" fill="white">CAR</text>
        </g>
        
        {/* Pause Indicator */}
        {isPaused && (
           <text x={carPos.x} y={carPos.y - 15} textAnchor="middle" fontSize="10" fill="red" fontWeight="bold">PAUSE (1h)</text>
        )}

      </svg>
    </div>
  );
};

function getCarPosition(progress: number, isDeviation: boolean) {
    if (!isDeviation) {
      const x = 50 + (300 * (progress / 100));
      return { x, y: 150 };
    } else {
      if (progress <= 50) {
        const p = progress / 50;
        const x = 50 + (150 * p);
        const y = 150 - (70 * p);
        return { x, y };
      } else {
        const p = (progress - 50) / 50;
        const x = 200 + (150 * p);
        const y = 80 + (70 * p);
        return { x, y };
      }
    }
}

function getConditionColor(c: RoadCondition) {
    switch(c) {
        case RoadCondition.DESTROYED: return "red";
        case RoadCondition.DAMAGED: return "orange";
        default: return "black";
    }
}

export default MapVisualizer;
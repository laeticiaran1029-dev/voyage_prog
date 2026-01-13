import React, { useState } from 'react';
import { SwingFrame, SwingPanel, SwingButton, SwingLabel, SwingTextField, SwingTabPane, SwingTextArea } from './components/SwingUI';
import { JAVA_FILES } from './utils/javaCode';
import { FileCode, Download, Play } from 'lucide-react';

// Simplified Logic imports for the Simulation tab (kept as a visual helper only)
import { RouteType, Car, RoadCondition } from './types';
import { DEFAULT_CAR, DIRECT_ROUTE_SEGMENTS, DEVIATION_ROUTE_SEGMENTS } from './constants';
import { calculateTrip } from './utils/calculations';
import MapVisualizer from './components/MapVisualizer';

const App: React.FC = () => {
  // We default to "code" because the user requested "Use Java".
  // The simulation is secondary.
  const [selectedFile, setSelectedFile] = useState<string>("Main.java");
  
  // --- Simulation State (Visual helper only) ---
  const [routeType, setRouteType] = useState<RouteType>(RouteType.DIRECT);
  const [car, setCar] = useState<Car>(DEFAULT_CAR);
  const [logs, setLogs] = useState<string>("");
  const [simProgress, setSimProgress] = useState(0);
  
  const runSimulation = () => {
    setLogs("Calcul en cours...\n");
    setSimProgress(0);
    const segs = routeType === RouteType.DIRECT ? DIRECT_ROUTE_SEGMENTS : DEVIATION_ROUTE_SEGMENTS;
    const res = calculateTrip(car, segs, "09:00");
    setLogs(res.logs.join("\n"));
    setSimProgress(100); // Instant visual update for simplicity
  };
  // ---------------------------------------------

  const JavaCodePanel = (
    <div className="h-full flex flex-row gap-2">
       {/* File List */}
       <SwingPanel title="Fichiers (.java)" className="w-1/4 flex flex-col gap-1 overflow-auto h-full p-1 bg-white">
          {Object.keys(JAVA_FILES).map(fileName => (
             <button
                key={fileName}
                onClick={() => setSelectedFile(fileName)}
                className={`text-left px-2 py-1 text-xs font-mono flex items-center gap-2 border-b border-gray-100 ${selectedFile === fileName ? 'bg-blue-100 text-blue-800 font-bold' : 'hover:bg-gray-100 text-black'}`}
             >
                <FileCode size={12} />
                {fileName}
             </button>
          ))}
       </SwingPanel>
       
       {/* Code Editor */}
       <SwingPanel title={`Source: ${selectedFile}`} className="w-3/4 flex flex-col h-full">
          <div className="bg-gray-100 p-1 border-b border-gray-300 flex justify-end">
             <span className="text-xs text-gray-500 mr-2 italic">Copiez ce code dans votre IDE Java</span>
          </div>
          <SwingTextArea 
            value={JAVA_FILES[selectedFile as keyof typeof JAVA_FILES]} 
            readOnly 
            className="h-full bg-white text-black" 
            style={{ fontFamily: 'Consolas, monospace', fontSize: '13px', whiteSpace: 'pre', lineHeight: '1.4' }} 
          />
       </SwingPanel>
    </div>
  );

  const SimulationPanel = (
    <div className="flex flex-col h-full gap-2">
      <div className="flex gap-4 p-2 bg-gray-200 border border-gray-400">
         <div className="flex flex-col gap-1">
             <SwingLabel>Route:</SwingLabel>
             <select onChange={(e) => setRouteType(e.target.value as RouteType)} className="text-xs border">
                 <option value={RouteType.DIRECT}>Directe (A-B)</option>
                 <option value={RouteType.DEVIATION}>Déviation (A-C-B)</option>
             </select>
         </div>
         <div className="flex items-end">
             <SwingButton onClick={runSimulation} className="font-bold flex gap-1">
                 <Play size={12}/> Tester Logique
             </SwingButton>
         </div>
      </div>
      <div className="flex-1 flex gap-2">
         <SwingPanel title="Aperçu Graphique" className="w-1/2 bg-white">
             <MapVisualizer routeType={routeType} segments={routeType === RouteType.DIRECT ? DIRECT_ROUTE_SEGMENTS : DEVIATION_ROUTE_SEGMENTS} progress={simProgress} isPaused={false} />
         </SwingPanel>
         <SwingPanel title="Sortie Console" className="w-1/2">
             <SwingTextArea value={logs} readOnly className="h-full font-mono text-xs" />
         </SwingPanel>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center h-full w-full">
        <SwingFrame title="Projet Java L2 - Générateur de Code" width="w-[900px]" height="h-[600px]">
           <SwingTabPane tabs={[
             { id: 'code', label: '1. Code Source (Java/Swing)', content: JavaCodePanel },
             { id: 'sim', label: '2. Aperçu Rapide', content: SimulationPanel }
           ]} />
        </SwingFrame>
    </div>
  );
};

export default App;
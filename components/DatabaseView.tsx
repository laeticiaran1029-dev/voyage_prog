import React from 'react';
import { DatabaseRecord } from '../types';
import { Database, Table, HardDrive } from 'lucide-react';

interface DatabaseViewProps {
  records: DatabaseRecord[];
}

const DatabaseView: React.FC<DatabaseViewProps> = ({ records }) => {
  const mysqlRecords = records.filter(r => r.type === 'MYSQL');
  const oracleRecords = records.filter(r => r.type === 'ORACLE');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      {/* MySQL Section */}
      <div className="bg-slate-800 rounded-lg p-4 border border-blue-900/50 shadow-lg">
        <div className="flex items-center gap-2 mb-4 text-blue-400">
          <Database size={20} />
          <h3 className="font-bold">MySQL (Données Voiture)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-slate-700/50">
              <tr>
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Modèle</th>
                <th className="px-3 py-2">Largeur</th>
                <th className="px-3 py-2">V.Max</th>
              </tr>
            </thead>
            <tbody>
              {mysqlRecords.length === 0 ? (
                <tr><td colSpan={4} className="px-3 py-4 text-center italic text-slate-500">En attente de simulation...</td></tr>
              ) : (
                mysqlRecords.map((rec, idx) => (
                  <tr key={idx} className="border-b border-slate-700 bg-slate-800/50 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <td className="px-3 py-2 font-mono">{rec.data.id}</td>
                    <td className="px-3 py-2">{rec.data.name}</td>
                    <td className="px-3 py-2">{rec.data.width}m</td>
                    <td className="px-3 py-2">{rec.data.maxSpeed} km/h</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Oracle Section */}
      <div className="bg-slate-800 rounded-lg p-4 border border-red-900/50 shadow-lg">
        <div className="flex items-center gap-2 mb-4 text-red-400">
          <HardDrive size={20} />
          <h3 className="font-bold">Oracle (Données Trajet)</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left text-slate-300">
            <thead className="text-xs text-slate-400 uppercase bg-slate-700/50">
              <tr>
                <th className="px-3 py-2">Départ</th>
                <th className="px-3 py-2">Arrivée</th>
                <th className="px-3 py-2">Dist.</th>
                <th className="px-3 py-2">Statut</th>
              </tr>
            </thead>
            <tbody>
               {oracleRecords.length === 0 ? (
                <tr><td colSpan={4} className="px-3 py-4 text-center italic text-slate-500">En attente de simulation...</td></tr>
              ) : (
                oracleRecords.map((rec, idx) => (
                  <tr key={idx} className="border-b border-slate-700 bg-slate-800/50 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <td className="px-3 py-2">{rec.data.startTime}</td>
                    <td className="px-3 py-2">{rec.data.arrivalTime}</td>
                    <td className="px-3 py-2">{rec.data.distance} km</td>
                     <td className="px-3 py-2">
                        <span className={`px-1.5 py-0.5 rounded ${rec.data.isValid ? 'bg-green-900 text-green-300' : 'bg-red-900 text-red-300'}`}>
                            {rec.data.isValid ? 'OK' : 'ERR'}
                        </span>
                     </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DatabaseView;
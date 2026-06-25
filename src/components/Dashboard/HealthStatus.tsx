import React from 'react';
import { useHealthStatus } from '../../hooks/useHealthStatus';
import { Activity, Wifi, WifiOff, Clock } from 'lucide-react';

export const HealthStatus: React.FC = () => {
  const { services, loading, httpResponseTime } = useHealthStatus();

  if (loading) {
    return (
      <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-700 rounded w-1/3"></div>
          <div className="space-y-2">
            <div className="h-10 bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-700 rounded"></div>
            <div className="h-10 bg-gray-700 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    return status === 'UP' ? 
      <Wifi className="w-5 h-5 text-green-400" /> : 
      <WifiOff className="w-5 h-5 text-red-400" />;
  };

  const getStatusColor = (status: string) => {
    return status === 'UP' ? 'bg-green-500/20 border-green-500/50' : 'bg-red-500/20 border-red-500/50';
  };

  return (
    <div className="bg-gray-800 rounded-lg p-6 shadow-lg border border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-400" />
          <h2 className="text-xl font-bold text-white">LIVE_TELEMETRY</h2>
        </div>
        <div className="text-xs text-gray-400">// Real-time health status & core metrics</div>
      </div>

      <div className="space-y-3">
        {services && Object.entries(services).map(([name, service]) => (
          <div 
            key={name}
            className={`flex items-center justify-between p-3 rounded-lg border ${getStatusColor(service.status)} transition-all`}
          >
            <div className="flex items-center gap-3">
              {getStatusIcon(service.status)}
              <span className="font-mono text-sm text-gray-300">{service.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono px-2 py-1 rounded ${service.status === 'UP' ? 'text-green-400' : 'text-red-400'}`}>
                {service.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-400">http_response_time</span>
          </div>
          <span className={`font-mono text-lg ${httpResponseTime > 1000 ? 'text-yellow-400' : 'text-green-400'}`}>
            {httpResponseTime}ms
          </span>
        </div>
      </div>
    </div>
  );
};
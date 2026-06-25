import { useState, useEffect, useCallback } from 'react';
import { healthService } from '../services/healthService';
import type { ServiceHealth } from '../types';

export const useHealthStatus = () => {
  const [services, setServices] = useState<{
    gateway: ServiceHealth;
    inventory: ServiceHealth;
    order: ServiceHealth;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [httpResponseTime, setHttpResponseTime] = useState<number>(0);

  const fetchHealth = useCallback(async () => {
    try {
      const startTime = Date.now();
      const healthData = await healthService.getAllHealthStatus();
      const totalTime = Date.now() - startTime;
      
      setServices(healthData);
      setHttpResponseTime(totalTime);
    } catch (error) {
      console.error('Error fetching health status:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth();
    
    // Polling cada 10 segundos
    const interval = setInterval(fetchHealth, 10000);
    return () => clearInterval(interval);
  }, [fetchHealth]);

  return { services, loading, httpResponseTime, refetch: fetchHealth };
};
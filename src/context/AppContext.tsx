// AppContext — Global application state
// Manages: executive view, timeframe, department filter, data connector states, report builder
import React, { createContext, useContext, useState, useCallback } from 'react';

interface DataConnectorState {
  id: string;
  name: string;
  type: string;
  status: 'connected' | 'disconnected' | 'error';
  lastSync: string;
  dataFreshness: 'fresh' | 'stale' | 'expired';
  qualityScore: number;
  reliability: 'high' | 'medium' | 'low';
}

interface ReportConfig {
  metrics: string[];
  timeRange: string;
  title: string;
}

interface AppContextType {
  // View state
  executiveView: boolean;
  setExecutiveView: (v: boolean) => void;
  timeframe: string;
  setTimeframe: (tf: string) => void;
  departmentFilter: string | null;
  setDepartmentFilter: (dept: string | null) => void;
  dateRange: { from?: Date; to?: Date };
  setDateRange: (range: { from?: Date; to?: Date }) => void;
  compareMode: boolean;
  setCompareMode: (v: boolean) => void;

  // Data connector state
  connectorStates: DataConnectorState[];
  setConnectorStates: (states: DataConnectorState[]) => void;
  toggleConnector: (id: string) => void;

  // Report builder
  reportConfig: ReportConfig;
  setReportConfig: (config: ReportConfig) => void;
  generateReport: () => void;
  showReportPreview: boolean;
  setShowReportPreview: (v: boolean) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

const CONNECTOR_STATE_KEY = 'synapse_connector_states';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [executiveView, setExecutiveView] = useState(false);
  const [timeframe, setTimeframe] = useState('30d');
  const [departmentFilter, setDepartmentFilter] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [compareMode, setCompareMode] = useState(false);
  const [showReportPreview, setShowReportPreview] = useState(false);
  const [reportConfig, setReportConfig] = useState<ReportConfig>({
    metrics: [],
    timeRange: '30d',
    title: 'Executive Report',
  });

  // Load connector states from localStorage
  const [connectorStates, setConnectorStates] = useState<DataConnectorState[]>(() => {
    const saved = localStorage.getItem(CONNECTOR_STATE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const toggleConnector = useCallback((id: string) => {
    setConnectorStates(prev => {
      const updated = prev.map(ds => {
        if (ds.id === id) {
          const isConnecting = ds.status !== 'connected';
          return {
            ...ds,
            status: isConnecting ? 'connected' as const : 'disconnected' as const,
            lastSync: isConnecting ? 'Just now' : 'Never',
            dataFreshness: isConnecting ? 'fresh' as const : 'expired' as const,
            qualityScore: isConnecting ? 95 : 0,
            reliability: isConnecting ? 'high' as const : 'low' as const,
          };
        }
        return ds;
      });
      localStorage.setItem(CONNECTOR_STATE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const generateReport = useCallback(() => {
    const report = {
      title: reportConfig.title,
      generatedAt: new Date().toISOString(),
      timeRange: reportConfig.timeRange,
      metrics: reportConfig.metrics,
      summary: `Report generated with ${reportConfig.metrics.length} metrics over ${reportConfig.timeRange} timeframe.`,
      data: reportConfig.metrics.map(m => ({
        metric: m,
        value: Math.round(50 + Math.random() * 40),
        trend: Math.random() > 0.5 ? 'up' : 'down',
        change: +(Math.random() * 15 - 5).toFixed(1),
      })),
    };

    console.log('=== PDF EXPORT SIMULATION ===');
    console.log(JSON.stringify(report, null, 2));
    console.log('=== END PDF EXPORT ===');

    setShowReportPreview(true);
    return report;
  }, [reportConfig]);

  return (
    <AppContext.Provider value={{
      executiveView, setExecutiveView,
      timeframe, setTimeframe,
      departmentFilter, setDepartmentFilter,
      dateRange, setDateRange,
      compareMode, setCompareMode,
      connectorStates, setConnectorStates,
      toggleConnector,
      reportConfig, setReportConfig,
      generateReport,
      showReportPreview, setShowReportPreview,
    }}>
      {children}
    </AppContext.Provider>
  );
};

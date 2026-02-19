import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { DataService } from "@/services/DataService";
import { useApp } from "@/context/AppContext";
import { Database, Users, Briefcase, DollarSign, FileSpreadsheet, Globe, CheckCircle, XCircle, AlertCircle, Clock, Shield } from "lucide-react";
import dataIntegrationHub from "@/assets/data-integration-hub.png";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const typeIcons: Record<string, React.ElementType> = {
  ERP: Database, CRM: Users, HRMS: Briefcase, Finance: DollarSign, CSV: FileSpreadsheet, API: Globe,
};

const statusConfig = {
  connected: { icon: CheckCircle, color: "text-success", label: "Connected" },
  disconnected: { icon: XCircle, color: "text-muted-foreground", label: "Disconnected" },
  error: { icon: AlertCircle, color: "text-destructive", label: "Error" },
};

const freshnessConfig = {
  fresh: { color: "bg-success", label: "Fresh" },
  stale: { color: "bg-warning", label: "Stale" },
  expired: { color: "bg-destructive", label: "Expired" },
};

const reliabilityConfig = {
  high: { color: "text-success", label: "High" },
  medium: { color: "text-warning", label: "Medium" },
  low: { color: "text-destructive", label: "Low" },
};

const DataSources = () => {
  const { connectorStates, setConnectorStates, toggleConnector } = useApp();
  const [sources, setSources] = useState<any[]>([]);

  useEffect(() => {
    DataService.fetchDataSources().then(s => {
      setSources(s);
      // Seed AppContext connector states if empty
      if (connectorStates.length === 0) {
        setConnectorStates(s.map((ds: any) => ({ id: ds.id, name: ds.name, type: ds.type, status: ds.status, lastSync: ds.lastSync, dataFreshness: ds.dataFreshness, qualityScore: ds.qualityScore, reliability: ds.reliability })));
      }
    });
  }, []);

  const toggle = (id: string) => {
    toggleConnector(id);
    setSources(s => s.map(ds => ds.id === id ? { ...ds, status: ds.status === "connected" ? "disconnected" : "connected", lastSync: ds.status === "connected" ? "Never" : new Date().toLocaleString(), dataFreshness: ds.status === "connected" ? "expired" as const : "fresh" as const, qualityScore: ds.status === "connected" ? 0 : 95, reliability: ds.status === "connected" ? "low" as const : "high" as const } : ds));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <h1 className="font-display text-2xl font-bold gradient-text mb-2">Data Sources</h1>
        <p className="text-sm text-muted-foreground mb-6">Manage your enterprise data integrations with governance tracking</p>

        {/* Data Integration Banner */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8 relative rounded-2xl overflow-hidden glow-border">
          <img src={dataIntegrationHub} alt="Data Integration Hub" className="w-full h-56 object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent flex items-center px-8">
            <div>
              <h2 className="font-display text-lg font-bold text-foreground">Enterprise Data Hub</h2>
              <p className="text-xs text-muted-foreground mt-1">Connect, monitor, and govern all your data pipelines</p>
            </div>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sources.map((ds) => {
            const Icon = typeIcons[ds.type] || Database;
            const st = statusConfig[ds.status];
            const StIcon = st.icon;
            const freshness = ds.dataFreshness ? freshnessConfig[ds.dataFreshness] : null;
            const reliability = ds.reliability ? reliabilityConfig[ds.reliability] : null;

            return (
              <motion.div key={ds.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card-hover p-6 rounded-xl gradient-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground">{ds.name}</h3>
                    <span className="text-xs text-muted-foreground">{ds.type}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <StIcon className={`w-4 h-4 ${st.color}`} />
                  <span className={`text-xs ${st.color}`}>{st.label}</span>
                  <span className="text-xs text-muted-foreground ml-auto flex items-center gap-1"><Clock className="w-3 h-3" /> {ds.lastSync}</span>
                </div>

                {/* Data Governance Indicators */}
                <div className="space-y-2 mb-4 p-3 rounded-lg bg-muted/20">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Data Freshness</span>
                    {freshness && (
                      <div className="flex items-center gap-1.5">
                        <div className={`w-2 h-2 rounded-full ${freshness.color}`} />
                        <span className="text-foreground">{freshness.label}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Quality Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${ds.qualityScore || 0}%` }}
                          transition={{ duration: 1 }}
                          className={`h-full rounded-full ${(ds.qualityScore || 0) > 80 ? "bg-success" : (ds.qualityScore || 0) > 50 ? "bg-warning" : "bg-destructive"}`}
                        />
                      </div>
                      <span className="text-foreground">{ds.qualityScore || 0}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Reliability</span>
                    {reliability && (
                      <span className={`flex items-center gap-1 ${reliability.color}`}>
                        <Shield className="w-3 h-3" /> {reliability.label}
                      </span>
                    )}
                  </div>
                </div>

                <button onClick={() => toggle(ds.id)} className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${ds.status === "connected" ? "bg-muted text-muted-foreground hover:bg-muted/80" : "gradient-primary text-primary-foreground hover:opacity-90"}`}>
                  {ds.status === "connected" ? "Disconnect" : "Connect"}
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DataSources;

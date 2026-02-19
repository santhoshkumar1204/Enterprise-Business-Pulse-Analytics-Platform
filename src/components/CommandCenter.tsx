import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, AlertTriangle, TrendingUp, Server, Database, X } from "lucide-react";
import { DataService } from "@/services/DataService";
import AnimatedCounter from "./AnimatedCounter";

interface CommandCenterProps {
  open: boolean;
  onClose: () => void;
}

const CommandCenter = ({ open, onClose }: CommandCenterProps) => {
  const [data, setData] = useState({ pulseScore: 0, activeAlerts: 0, forecastChange: 0, lastUpdate: "" });

  useEffect(() => {
    if (open) {
      DataService.fetchCommandCenter().then(d => setData(d));
    }
  }, [open]);

  const items = [
    { icon: Activity, label: "Pulse Score", value: data.pulseScore, suffix: "", color: "text-primary" },
    { icon: AlertTriangle, label: "Active Alerts", value: data.activeAlerts, suffix: "", color: "text-destructive" },
    { icon: TrendingUp, label: "Forecast Δ", value: data.forecastChange, suffix: "%", color: "text-accent", prefix: "+" },
    { icon: Server, label: "System Health", value: 99.97, suffix: "%", color: "text-success" },
    { icon: Database, label: "Data Sync", value: 100, suffix: "%", color: "text-success" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-16 left-0 right-0 z-40 overflow-hidden"
        >
          <div className="glass-card border-b border-border/50 px-4 py-4">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-xs font-semibold gradient-text tracking-wider">ENTERPRISE COMMAND CENTER</h3>
                <button onClick={onClose} className="p-1 rounded hover:bg-muted transition-colors">
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {items.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="glass-card p-3 rounded-lg flex items-center gap-3"
                  >
                    <item.icon className={`w-4 h-4 ${item.color} flex-shrink-0`} />
                    <div>
                      <span className={`font-display text-lg font-bold ${item.color}`}>
                        <AnimatedCounter target={item.value} prefix={item.prefix} suffix={item.suffix} decimals={item.suffix === "%" && item.value < 100 ? 1 : 0} />
                      </span>
                      <p className="text-[10px] text-muted-foreground">{item.label}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 text-right">Last updated: {data.lastUpdate}</p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandCenter;

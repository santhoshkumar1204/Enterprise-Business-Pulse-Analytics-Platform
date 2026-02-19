import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Zap, Search, Lightbulb } from "lucide-react";
import { DataService } from "@/services/DataService";

const typeConfig = {
  risk: { icon: ShieldAlert, color: "text-destructive", border: "border-l-destructive" },
  anomaly: { icon: Search, color: "text-warning", border: "border-l-warning" },
  opportunity: { icon: Lightbulb, color: "text-success", border: "border-l-success" },
  correlation: { icon: Zap, color: "text-accent", border: "border-l-accent" },
};

const AIInsightHub = () => {
  const [insights, setInsights] = useState<any[]>([]);

  useEffect(() => {
    DataService.fetchAIInsights().then(i => setInsights(i));
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-xl gradient-border">
      <h3 className="font-display text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
        <Zap className="w-4 h-4 text-accent" /> AI Insight Hub
      </h3>
      <div className="grid sm:grid-cols-2 gap-3">
        {insights.map((insight, i) => {
          const cfg = typeConfig[insight.type];
          const Icon = cfg.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-4 rounded-lg bg-muted/30 border-l-2 ${cfg.border} glass-card-hover`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${cfg.color}`} />
                <span className={`text-xs font-semibold ${cfg.color}`}>{insight.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{insight.text}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AIInsightHub;

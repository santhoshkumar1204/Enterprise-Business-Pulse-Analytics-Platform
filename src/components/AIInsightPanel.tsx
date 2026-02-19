import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";
import { DataService } from "@/services/DataService";

const defaultInsights = [
  { icon: TrendingDown, text: "Customer dissatisfaction rising in Q3 — churn probability increased 8% across Support and Sales departments.", type: "warning" as const },
  { icon: TrendingUp, text: "Operational efficiency improved by 4% this month — driven by Engineering and Product delivery speed.", type: "positive" as const },
  { icon: AlertTriangle, text: "Financial risk volatility trending upward — 2σ threshold breach expected within 14 days if trend continues.", type: "critical" as const },
  { icon: Brain, text: "Workforce sentiment recovery detected in Marketing after Q2 leadership intervention — up 11 points.", type: "positive" as const },
];

const iconMap: Record<string, React.ElementType> = {
  risk: AlertTriangle,
  anomaly: TrendingDown,
  opportunity: TrendingUp,
  correlation: Brain,
};

const typeMap: Record<string, "warning" | "positive" | "critical"> = {
  risk: "critical",
  anomaly: "warning",
  opportunity: "positive",
  correlation: "positive",
};

const typeStyles = {
  warning: "border-l-warning text-warning",
  positive: "border-l-success text-success",
  critical: "border-l-destructive text-destructive",
};

const AIInsightPanel = () => {
  const [insights, setInsights] = useState(defaultInsights);

  useEffect(() => {
    DataService.fetchAIInsights().then(aiInsights => {
      if (aiInsights && aiInsights.length > 0) {
        setInsights(aiInsights.map((ai: any) => ({
          icon: iconMap[ai.type] || Brain,
          text: ai.text,
          type: typeMap[ai.type] || "positive" as const,
        })));
      }
    });
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="glass-card p-6 rounded-xl">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-primary" />
        <h3 className="font-display text-sm font-semibold text-foreground">AI Insights</h3>
      </div>
      <div className="space-y-3">
        {insights.map((insight, i) => {
          const Icon = insight.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.15 }} className={`p-3 rounded-lg bg-muted/30 border-l-2 ${typeStyles[insight.type]}`}>
              <div className="flex items-start gap-2">
                <Icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-foreground">{insight.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AIInsightPanel;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import { DataService } from "@/services/DataService";
import { useApp } from "@/context/AppContext";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const trendIcons = {
  up: { icon: TrendingUp, color: "text-success" },
  down: { icon: TrendingDown, color: "text-destructive" },
  stable: { icon: Minus, color: "text-muted-foreground" },
};

type ScorecardEntry = { department: string; kpiScore: number; pulseContribution: number; riskExposure: number; trend: "up" | "down" | "stable" };

const Scorecard = () => {
  const { departmentFilter } = useApp();
  const [data, setData] = useState<ScorecardEntry[]>([]);

  useEffect(() => {
    DataService.fetchScorecard(departmentFilter).then(d => setData(d));
  }, [departmentFilter]);

  const sorted = [...data].sort((a, b) => b.kpiScore - a.kpiScore);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <h1 className="font-display text-2xl font-bold gradient-text mb-2">Performance Scorecard</h1>
        <p className="text-sm text-muted-foreground mb-8">Department-level KPI rankings and pulse contributions</p>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Rank</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Department</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">KPI Score</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Pulse Contribution</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Risk Exposure</th>
                  <th className="text-left p-4 text-xs font-semibold text-muted-foreground">Trend</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((entry, i) => {
                  const trend = trendIcons[entry.trend];
                  const TrendIcon = trend.icon;
                  return (
                    <motion.tr
                      key={entry.department}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                    >
                      <td className="p-4 font-display font-bold text-primary">#{i + 1}</td>
                      <td className="p-4 text-foreground font-medium">{entry.department}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${entry.kpiScore}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className="h-full rounded-full gradient-primary"
                            />
                          </div>
                          <span className="text-foreground font-medium">{entry.kpiScore}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="text-accent font-medium">{entry.pulseContribution}%</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${entry.riskExposure}%` }}
                              transition={{ duration: 1, delay: i * 0.1 }}
                              className={`h-full rounded-full ${entry.riskExposure > 25 ? "bg-destructive" : entry.riskExposure > 15 ? "bg-warning" : "bg-success"}`}
                            />
                          </div>
                          <span className="text-muted-foreground">{entry.riskExposure}%</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <TrendIcon className={`w-4 h-4 ${trend.color}`} />
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Scorecard;

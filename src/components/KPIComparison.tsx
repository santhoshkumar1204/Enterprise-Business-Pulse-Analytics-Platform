import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { DataService } from "@/services/DataService";

type Mode = "month" | "department" | "forecast";
const modeLabels: Record<Mode, [string, string]> = {
  month: ["This Month", "Last Month"],
  department: ["Dept A", "Dept B"],
  forecast: ["Forecast", "Actual"],
};

const KPIComparison = () => {
  const [mode, setMode] = useState<Mode>("month");
  const [comparisonData, setComparisonData] = useState<Record<string, any[]>>({});

  useEffect(() => {
    DataService.fetchKPIComparison().then(d => setComparisonData(d));
  }, []);

  const data = comparisonData[mode] || [];
  const labels = modeLabels[mode];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-sm font-semibold text-foreground">KPI Comparison</h3>
        <div className="flex gap-1">
          {(["month", "department", "forecast"] as Mode[]).map(m => (
            <button key={m} onClick={() => setMode(m)} className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${mode === m ? "gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
              {m === "month" ? "Monthly" : m === "department" ? "Dept" : "Forecast"}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
          <XAxis dataKey="label" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
          <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
          <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
          <Legend />
          <Bar dataKey="current" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name={labels[0]} />
          <Bar dataKey="previous" fill="hsl(270 60% 55% / 0.5)" radius={[4, 4, 0, 0]} name={labels[1]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default KPIComparison;

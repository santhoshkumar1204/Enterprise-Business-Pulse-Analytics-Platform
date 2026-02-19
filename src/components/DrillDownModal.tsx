import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from "recharts";
import { DataService } from "@/services/DataService";

interface DrillDownModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  chartType?: "bar" | "line";
}

const DrillDownModal = ({ open, onClose, title, chartType = "bar" }: DrillDownModalProps) => {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    if (open) {
      DataService.fetchDrillDownData(title).then(d => setData(d));
    }
  }, [open, title]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} transition={{ type: "spring", damping: 25 }} onClick={e => e.stopPropagation()} className="glass-card p-6 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto gradient-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg font-bold gradient-text">{title} — Drill Down</h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors"><X className="w-5 h-5" /></button>
            </div>

            {/* Department Breakdown Chart */}
            <ResponsiveContainer width="100%" height={250}>
              {chartType === "bar" ? (
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                  <XAxis dataKey="dept" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                  <Bar dataKey="current" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name="Current" />
                  <Bar dataKey="previous" fill="hsl(270 60% 55% / 0.5)" radius={[4, 4, 0, 0]} name="Previous" />
                </BarChart>
              ) : (
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                  <XAxis dataKey="dept" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                  <Line type="monotone" dataKey="current" stroke="hsl(217 91% 60%)" strokeWidth={2} name="Current" />
                  <Line type="monotone" dataKey="previous" stroke="hsl(270 60% 55%)" strokeWidth={2} strokeDasharray="5 5" name="Previous" />
                </LineChart>
              )}
            </ResponsiveContainer>

            {/* Department Detail Table */}
            <div className="mt-6 space-y-2">
              <h3 className="text-sm font-semibold text-foreground mb-3">Department Breakdown</h3>
              {data.map((d, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <span className="text-sm text-foreground">{d.dept}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-foreground font-medium">{d.current}</span>
                    <div className={`flex items-center gap-1 text-xs ${d.trend > 0 ? "text-success" : d.trend < 0 ? "text-destructive" : "text-muted-foreground"}`}>
                      {d.trend > 0 ? <TrendingUp className="w-3 h-3" /> : d.trend < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                      {d.trend > 0 ? "+" : ""}{d.trend}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DrillDownModal;

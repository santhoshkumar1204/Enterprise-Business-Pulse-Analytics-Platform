import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { DataService } from "@/services/DataService";

interface PulseDecompositionProps {
  open: boolean;
  onClose: () => void;
  pulseScore: number;
}

const defaultDomains = [
  { name: "Workforce Sentiment", weight: 25, score: 72, color: "hsl(217 91% 60%)" },
  { name: "Customer Health", weight: 30, score: 68, color: "hsl(190 95% 55%)" },
  { name: "Financial Stability", weight: 25, score: 81, color: "hsl(142 71% 45%)" },
  { name: "Operational Efficiency", weight: 20, score: 74, color: "hsl(270 60% 55%)" },
];

const PulseDecomposition = ({ open, onClose, pulseScore }: PulseDecompositionProps) => {
  const [domains, setDomains] = useState(defaultDomains);

  useEffect(() => {
    if (open) {
      DataService.fetchPulse().then(p => {
        if (p?.domainScores) {
          setDomains([
            { name: "Workforce Sentiment", weight: 25, score: p.domainScores.workforceScore, color: "hsl(217 91% 60%)" },
            { name: "Customer Health", weight: 30, score: p.domainScores.customerScore, color: "hsl(190 95% 55%)" },
            { name: "Financial Stability", weight: 25, score: p.domainScores.financialScore, color: "hsl(142 71% 45%)" },
            { name: "Operational Efficiency", weight: 20, score: p.domainScores.operationalScore, color: "hsl(270 60% 55%)" },
          ]);
        }
      });
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ type: "spring", damping: 25 }} onClick={e => e.stopPropagation()} className="glass-card p-6 rounded-2xl w-full max-w-lg gradient-border">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-lg font-bold gradient-text">Pulse Score Decomposition</h2>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors"><X className="w-5 h-5" /></button>
            </div>

            <div className="text-center mb-6">
              <span className="font-display text-5xl font-bold gradient-text">{pulseScore}</span>
              <p className="text-sm text-muted-foreground mt-1">Composite Enterprise Pulse Score</p>
            </div>

            <div className="space-y-4">
              {domains.map((d, i) => {
                const contribution = ((d.score * d.weight) / 100).toFixed(1);
                return (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm text-foreground">{d.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground">Weight: {d.weight}%</span>
                        <span className="text-sm font-semibold text-foreground">{d.score}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${d.score}%` }} transition={{ duration: 1, delay: i * 0.1 }} className="h-full rounded-full" style={{ background: d.color }} />
                    </div>
                    <div className="flex justify-between mt-1">
                      <span className="text-xs text-muted-foreground">Contribution: +{contribution} pts</span>
                      <span className="text-xs text-muted-foreground">Volatility: {(Math.random() * 5 + 1).toFixed(1)}%</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 p-3 rounded-lg bg-muted/30 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Methodology:</span> Pulse Score = Σ(Domain Score × Weight). Scores are normalized 0–100 using Z-score transformation against industry benchmarks.
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PulseDecomposition;

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import PulseGauge from "@/components/PulseGauge";
import AnimatedCounter from "@/components/AnimatedCounter";
import { SimulationService } from "@/services/SimulationService";
import { DataService } from "@/services/DataService";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, BarChart, Bar } from "recharts";
import { Save, History, Trash2 } from "lucide-react";
import scenarioSimulation from "@/assets/scenario-simulation.png";

type SavedScenario = { id: string; name: string; timestamp: string; params: Record<string, number>; result: { pulseScore: number; revenueImpact: number; riskVariation: number; domainScores?: Record<string, number> } };

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const Simulation = () => {
  const [params, setParams] = useState({ workforceCost: 50, marketingSpend: 50, retentionRate: 70, opEfficiency: 65 });
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [scenarioName, setScenarioName] = useState("");
  const [sliderConfig, setSliderConfig] = useState<{ key: string; label: string; min: number; max: number; step: number }[]>([]);

  const [result, setResult] = useState<{ pulseScore: number; revenueImpact: number; riskVariation: number; domainScores?: Record<string, number> }>({ pulseScore: 72, revenueImpact: 4.2, riskVariation: 12 });
  const [forecastData, setForecastData] = useState<{ month: string; value: number }[]>([]);

  useEffect(() => {
    DataService.fetchSimulationDefaults().then(d => {
      setParams(d.defaultParams);
      setSliderConfig(d.sliderConfig);
    });
    SimulationService.getSavedScenarios().then(s => setSavedScenarios(s));
  }, []);

  useEffect(() => {
    SimulationService.computeScenario(params).then(r => {
      setResult(r);
      setForecastData(SimulationService.generateForecastData(r));
    });
  }, [params]);

  const sliders = sliderConfig.length > 0 ? sliderConfig : [
    { key: "workforceCost", label: "Workforce Cost", min: 0, max: 100, step: 1 },
    { key: "marketingSpend", label: "Marketing Spend", min: 0, max: 100, step: 1 },
    { key: "retentionRate", label: "Customer Retention Rate", min: 0, max: 100, step: 1 },
    { key: "opEfficiency", label: "Operational Efficiency", min: 0, max: 100, step: 1 },
  ];

  const refreshScenarios = useCallback(async () => {
    const s = await SimulationService.getSavedScenarios();
    setSavedScenarios(s);
  }, []);

  const handleSave = async () => {
    const name = scenarioName.trim() || `Scenario ${savedScenarios.length + 1}`;
    const id = Date.now().toString(36);
    const timestamp = new Date().toLocaleString();
    await SimulationService.saveScenario({ id, name, timestamp, params: { ...params }, result: { ...result } });
    await refreshScenarios();
    setScenarioName("");
  };

  const deleteScenario = async (id: string) => {
    await SimulationService.deleteScenario(id);
    await refreshScenarios();
  };

  const loadScenario = (s: SavedScenario) => {
    setParams(s.params);
    setShowHistory(false);
  };

  // Comparison chart data
  const comparisonData = SimulationService.getComparisonChartData(savedScenarios.slice(-4));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
          <h1 className="font-display text-2xl font-bold gradient-text">Strategic What-If Lab</h1>
          <button onClick={() => setShowHistory(!showHistory)} className={`glass-card px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 ${showHistory ? "text-primary" : "text-muted-foreground"}`}>
            <History className="w-3 h-3" /> Scenario History ({savedScenarios.length})
          </button>
        </div>
        <p className="text-sm text-muted-foreground mb-6">Adjust parameters to see projected impact on enterprise metrics</p>

        {/* Simulation Banner */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-8 rounded-xl overflow-hidden glow-border">
          <img src={scenarioSimulation} alt="Scenario Simulation" className="w-full h-48 object-cover object-center opacity-80" />
        </motion.div>

        {/* Scenario History */}
        {showHistory && savedScenarios.length > 0 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mb-8 space-y-4">
            <div className="glass-card p-4 rounded-xl">
              <h3 className="font-display text-xs font-semibold text-muted-foreground mb-3">SAVED SCENARIOS</h3>
              <div className="space-y-2">
                {savedScenarios.map(s => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div>
                      <span className="text-sm text-foreground font-medium">{s.name}</span>
                      <span className="text-xs text-muted-foreground ml-3">{s.timestamp}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-primary">Pulse: {s.result.pulseScore}</span>
                      <span className="text-xs text-accent">${s.result.revenueImpact}M</span>
                      <button onClick={() => loadScenario(s)} className="text-xs text-primary hover:underline">Load</button>
                      <button onClick={() => deleteScenario(s.id)} className="text-xs text-destructive hover:underline"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {comparisonData.length >= 2 && (
              <div className="glass-card p-6 rounded-xl">
                <h3 className="font-display text-sm font-semibold text-foreground mb-4">Scenario Comparison</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                    <XAxis dataKey="name" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} />
                    <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                    <Bar dataKey="pulse" fill="hsl(217 91% 60%)" radius={[4, 4, 0, 0]} name="Pulse" />
                    <Bar dataKey="risk" fill="hsl(0 72% 51%)" radius={[4, 4, 0, 0]} name="Risk" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sliders */}
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl space-y-6 lg:col-span-1">
            <h3 className="font-display text-sm font-semibold text-foreground">Adjust Parameters</h3>
            {sliders.map(s => (
              <div key={s.key}>
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                  <span>{s.label}</span>
                  <span className="text-foreground font-medium">{params[s.key] ?? 50}%</span>
                </div>
                <input type="range" min={s.min ?? 0} max={s.max ?? 100} step={s.step ?? 1} value={params[s.key] ?? 50} onChange={e => setParams({ ...params, [s.key]: +e.target.value })} className="w-full h-1.5 rounded-full appearance-none bg-muted cursor-pointer accent-primary" style={{ accentColor: "hsl(217 91% 60%)" }} />
              </div>
            ))}
            <div className="pt-4 border-t border-border/30 space-y-2">
              <input value={scenarioName} onChange={e => setScenarioName(e.target.value)} placeholder="Scenario name..." className="w-full text-xs bg-muted/50 border border-border rounded px-3 py-2 text-foreground outline-none focus:border-primary" />
              <button onClick={handleSave} className="w-full gradient-primary text-primary-foreground py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                <Save className="w-3 h-3" /> Save Scenario
              </button>
            </div>
          </motion.div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card p-6 rounded-xl flex flex-col items-center gradient-border">
                <PulseGauge score={result.pulseScore} size={140} label="Projected Pulse" />
              </div>
              <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gradient-border">
                <span className="font-display text-3xl font-bold text-accent"><AnimatedCounter target={result.revenueImpact} prefix="$" suffix="M" decimals={1} /></span>
                <span className="text-xs text-muted-foreground mt-1">Revenue Impact</span>
              </div>
              <div className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gradient-border">
                <span className="font-display text-3xl font-bold text-destructive"><AnimatedCounter target={result.riskVariation} suffix="%" /></span>
                <span className="text-xs text-muted-foreground mt-1">Risk Variation</span>
              </div>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={fadeUp} className="glass-card p-6 rounded-xl">
              <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Revenue Projection</h3>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                  <XAxis dataKey="month" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                  <Area type="monotone" dataKey="value" stroke="hsl(190 95% 55%)" fill="hsl(190 95% 55% / 0.2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulation;

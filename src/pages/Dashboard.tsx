import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import PulseGauge from "@/components/PulseGauge";
import AnimatedCounter from "@/components/AnimatedCounter";
import DrillDownModal from "@/components/DrillDownModal";
import PulseDecomposition from "@/components/PulseDecomposition";
import AIInsightPanel from "@/components/AIInsightPanel";
import AIInsightHub from "@/components/AIInsightHub";
import KPIComparison from "@/components/KPIComparison";
import CommandCenter from "@/components/CommandCenter";
import ReportBuilder from "@/components/ReportBuilder";
import { DataService } from "@/services/DataService";
import { useApp } from "@/context/AppContext";
import { LineChart, Line, BarChart, Bar, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, Radar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Download, FileText, Calendar, ChevronDown, Eye, EyeOff, Terminal, Filter, ToggleLeft, ToggleRight } from "lucide-react";
import { format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import alertDataJson from "@/data/alertData.json";
import pulseMonitor from "@/assets/pulse-monitor.png";
import financialAnalytics from "@/assets/financial-analytics.png";

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const timeframes = ["7d", "30d", "90d", "custom"] as const;

const Dashboard = () => {
  const { executiveView, setExecutiveView, timeframe, setTimeframe, dateRange, setDateRange, compareMode, setCompareMode, departmentFilter, setDepartmentFilter, reportConfig, setReportConfig, generateReport, showReportPreview, setShowReportPreview } = useApp();
  const [drillDown, setDrillDown] = useState<{ open: boolean; title: string; chartType: "bar" | "line" }>({ open: false, title: "", chartType: "bar" });
  const [pulseModalOpen, setPulseModalOpen] = useState(false);
  const [exporting, setExporting] = useState<string | null>(null);
  const [commandCenterOpen, setCommandCenterOpen] = useState(false);
  const [reportBuilderOpen, setReportBuilderOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  // Async data state
  const [pulse, setPulse] = useState<any>(null);
  const [sentiment, setSentiment] = useState<any[]>([]);
  const [previousSentiment, setPreviousSentiment] = useState<any[]>([]);
  const [revenue, setRevenue] = useState<any[]>([]);
  const [previousRevenue, setPreviousRevenue] = useState<any[]>([]);
  const [churn, setChurn] = useState<any[]>([]);
  const [radar, setRadar] = useState<any[]>([]);
  const [risk, setRisk] = useState<any[]>([]);
  const [narratives, setNarratives] = useState<any>({});
  const [departments, setDepartments] = useState<string[]>([]);

  const tf = timeframe;
  const setTf = useCallback((v: string) => setTimeframe(v), [setTimeframe]);

  // Load data whenever timeframe or department filter changes
  useEffect(() => {
    let cancelled = false;
    const loadData = async () => {
      setLoading(true);
      const [pulseData, sentimentData, prevSentiment, revenueData, prevRevenue, churnData, radarData, riskData, narrativeData, deptData] = await Promise.all([
        DataService.fetchPulse(),
        DataService.fetchSentimentTrend(tf),
        DataService.fetchPreviousSentimentTrend(tf),
        DataService.fetchRevenueForecast(tf),
        DataService.fetchPreviousRevenueForecast(tf),
        DataService.fetchChurnData(departmentFilter),
        DataService.fetchRadarData(),
        DataService.fetchRiskVolatility(tf),
        DataService.fetchTrendNarratives(),
        DataService.fetchDepartments(),
      ]);
      if (!cancelled) {
        setPulse(pulseData);
        setSentiment(sentimentData);
        setPreviousSentiment(prevSentiment);
        setRevenue(revenueData);
        setPreviousRevenue(prevRevenue);
        setChurn(churnData);
        setRadar(radarData);
        setRisk(riskData);
        setNarratives(narrativeData);
        setDepartments(deptData.map((d: any) => d.name));
        setLoading(false);
      }
    };
    loadData();
    return () => { cancelled = true; };
  }, [tf, departmentFilter]);

  // Merge current + previous for compare mode
  const sentimentCompare = useMemo(() => {
    if (!compareMode) return sentiment;
    return sentiment.map((s: any, i: number) => ({
      ...s,
      previous: previousSentiment[i]?.value ?? null,
    }));
  }, [sentiment, previousSentiment, compareMode]);

  const revenueCompare = useMemo(() => {
    if (!compareMode) return revenue;
    return revenue.map((r: any, i: number) => ({
      ...r,
      previousValue: previousRevenue[i]?.value ?? null,
    }));
  }, [revenue, previousRevenue, compareMode]);

  const alerts = alertDataJson.alerts;

  const indices = pulse ? [
    { label: "Risk Index", value: pulse.riskIndex, color: "text-destructive" },
    { label: "Stability Index", value: pulse.stabilityIndex, color: "text-success" },
    { label: "Momentum Index", value: pulse.momentumIndex, color: "text-primary" },
    { label: "Sentiment Index", value: pulse.sentimentIndex, color: "text-accent" },
  ] : [];

  const topAlerts = alerts.filter(a => a.severity === "high").slice(0, 3);

  const openDrillDown = (title: string, chartType: "bar" | "line" = "bar") => {
    setDrillDown({ open: true, title, chartType });
  };

  const handleExport = (type: string) => {
    setExporting(type);
    if (type === "Download Report") {
      setReportConfig({ metrics: ["Pulse Score", "Risk Index", "Revenue Forecast", "Sentiment Index"], timeRange: tf, title: "Executive Dashboard Report" });
      generateReport();
    }
    setTimeout(() => { setExporting(null); console.log(`[PDF EXPORT] ${type} exported successfully`); }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CommandCenter open={commandCenterOpen} onClose={() => setCommandCenterOpen(false)} />

      <div className={`pt-20 pb-10 px-4 max-w-7xl mx-auto ${commandCenterOpen ? "mt-24" : ""}`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold gradient-text">Executive Dashboard</h1>
            <p className="text-sm text-muted-foreground">Enterprise Pulse Intelligence Overview</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {/* Command Center Toggle */}
            <button onClick={() => setCommandCenterOpen(!commandCenterOpen)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${commandCenterOpen ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>
              <Terminal className="w-3 h-3" /> Command Center
            </button>
            {/* Executive View Toggle */}
            <button onClick={() => setExecutiveView(!executiveView)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${executiveView ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>
              {executiveView ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />} Executive View
            </button>
            {/* Compare Toggle */}
            <button onClick={() => setCompareMode(!compareMode)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${compareMode ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>
              {compareMode ? <ToggleRight className="w-3 h-3" /> : <ToggleLeft className="w-3 h-3" />} Compare
            </button>
            {/* Department Filter */}
            <Popover>
              <PopoverTrigger asChild>
                <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${departmentFilter ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>
                  <Filter className="w-3 h-3" /> {departmentFilter || "All Depts"}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-40 p-2" align="end">
                <button onClick={() => setDepartmentFilter(null)} className={`w-full text-left px-3 py-1.5 rounded text-xs transition-colors ${!departmentFilter ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>All</button>
                {departments.map(d => (
                  <button key={d} onClick={() => setDepartmentFilter(d)} className={`w-full text-left px-3 py-1.5 rounded text-xs transition-colors ${departmentFilter === d ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground"}`}>{d}</button>
                ))}
              </PopoverContent>
            </Popover>
            {/* Date Range Filter */}
            {timeframes.map(t => (
              t !== "custom" ? (
                <button key={t} onClick={() => setTf(t)} className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${tf === t ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>{t}</button>
              ) : (
                <Popover key={t}>
                  <PopoverTrigger asChild>
                    <button className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${tf === "custom" ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"}`}>
                      <Calendar className="w-3 h-3" />
                      {dateRange.from ? `${format(dateRange.from, "MMM d")}${dateRange.to ? ` - ${format(dateRange.to, "MMM d")}` : ""}` : "Custom"}
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="end">
                    <CalendarComponent mode="range" selected={dateRange.from && dateRange.to ? { from: dateRange.from, to: dateRange.to } : undefined} onSelect={(range) => { setDateRange({ from: range?.from, to: range?.to }); setTf("custom"); }} className={cn("p-3 pointer-events-auto")} />
                  </PopoverContent>
                </Popover>
              )
            ))}
          </div>
        </div>

        {/* Pulse Intelligence Banner */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-6 relative rounded-xl overflow-hidden">
          <img src={pulseMonitor} alt="Enterprise Pulse Intelligence" className="w-full h-32 sm:h-40 object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent flex items-center pl-6 sm:pl-10">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold gradient-text">Enterprise Pulse Intelligence</h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">Real-time multi-signal fusion across all domains</p>
            </div>
          </div>
        </motion.div>

        {/* Pulse Score + Indices */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-8">
          <div className="glass-card p-6 rounded-xl flex justify-center lg:col-span-1 gradient-border cursor-pointer hover:border-primary/40 transition-all" onClick={() => setPulseModalOpen(true)} title="Click for decomposition">
            <PulseGauge score={pulse?.pulseScore ?? 0} />
          </div>
          {indices.map((idx, i) => (
            <div key={i} className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gradient-border glass-card-hover">
              <span className={`font-display text-3xl font-bold ${idx.color}`}>
                <AnimatedCounter target={idx.value} />
              </span>
              <span className="text-xs text-muted-foreground mt-1">{idx.label}</span>
            </div>
          ))}
        </motion.div>

        {/* Executive View - simplified */}
        <AnimatePresence>
          {executiveView && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mb-8 space-y-6">
              <div className="glass-card p-6 rounded-xl gradient-border">
                <h3 className="font-display text-sm font-semibold text-foreground mb-4">Strategic Recommendations</h3>
                <div className="space-y-2">
                  <div className="p-3 rounded-lg bg-destructive/10 border-l-2 border-l-destructive text-xs text-foreground">⚠️ Address financial volatility — activate contingency hedging within 48 hours.</div>
                  <div className="p-3 rounded-lg bg-warning/10 border-l-2 border-l-warning text-xs text-foreground">🔄 Stabilize Engineering sentiment — schedule leadership all-hands this week.</div>
                  <div className="p-3 rounded-lg bg-success/10 border-l-2 border-l-success text-xs text-foreground">📈 Capitalize on operational efficiency gains — reallocate 10% budget to Product.</div>
                </div>
              </div>
              <div className="glass-card p-6 rounded-xl">
                <h3 className="font-display text-sm font-semibold text-foreground mb-3">Top Alerts</h3>
                {topAlerts.map(a => (
                  <div key={a.id} className="flex items-center gap-3 py-2 border-b border-border/30 last:border-0">
                    <span className="text-xs font-bold px-2 py-0.5 rounded severity-high">HIGH</span>
                    <span className="text-xs text-foreground">{a.title}</span>
                    <span className="text-xs text-muted-foreground ml-auto">{a.timestamp}</span>
                  </div>
                ))}
              </div>
              <div className="rounded-xl overflow-hidden glow-border">
                <img src={financialAnalytics} alt="Financial Analytics Overview" className="w-full h-48 object-cover object-center opacity-75" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI Insight Panel + Hub */}
        {!executiveView && (
          <>
            <div className="mb-8"><AIInsightPanel /></div>
            <div className="mb-8"><AIInsightHub /></div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Sentiment Trend */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card p-6 rounded-xl cursor-pointer" onClick={() => openDrillDown("Workforce Sentiment", "line")}>
                <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Workforce Sentiment Trend <span className="text-xs text-muted-foreground font-normal ml-1">(click to drill down)</span></h3>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={sentimentCompare}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                    <XAxis dataKey="date" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                    <Line type="monotone" dataKey="value" stroke="hsl(217 91% 60%)" strokeWidth={2} dot={false} name="Current" />
                    {compareMode && <Line type="monotone" dataKey="previous" stroke="hsl(270 60% 55%)" strokeWidth={2} dot={false} strokeDasharray="5 5" name="Previous" />}
                  </LineChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-l-primary/30 pl-3">{narratives?.sentiment}</p>
              </motion.div>

              {/* Churn */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card p-6 rounded-xl cursor-pointer" onClick={() => openDrillDown("Customer Churn", "bar")}>
                <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Customer Churn Probability <span className="text-xs text-muted-foreground font-normal ml-1">(click to drill down)</span></h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={churn}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                    <XAxis dataKey="department" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                    <Bar dataKey="probability" fill="hsl(270 60% 55%)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-l-secondary/30 pl-3">{narratives?.churn}</p>
              </motion.div>

              {/* Revenue Forecast */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card p-6 rounded-xl cursor-pointer" onClick={() => openDrillDown("Revenue Forecast", "line")}>
                <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Revenue Forecast ($M) <span className="text-xs text-muted-foreground font-normal ml-1">(click to drill down)</span></h3>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={revenueCompare}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                    <XAxis dataKey="date" tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                    <Area type="monotone" dataKey="upper" stroke="none" fill="hsl(190 95% 55% / 0.1)" />
                    <Area type="monotone" dataKey="lower" stroke="none" fill="hsl(190 95% 55% / 0.05)" />
                    <Area type="monotone" dataKey="value" stroke="hsl(190 95% 55%)" fill="hsl(190 95% 55% / 0.2)" strokeWidth={2} name="Current" />
                    {compareMode && <Area type="monotone" dataKey="previousValue" stroke="hsl(270 60% 55%)" fill="hsl(270 60% 55% / 0.1)" strokeWidth={2} strokeDasharray="5 5" name="Previous" />}
                  </AreaChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-l-accent/30 pl-3">{narratives?.revenue}</p>
              </motion.div>

              {/* Radar */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card p-6 rounded-xl cursor-pointer" onClick={() => openDrillDown("Department Performance", "bar")}>
                <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Department Performance <span className="text-xs text-muted-foreground font-normal ml-1">(click to drill down)</span></h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={radar}>
                    <PolarGrid stroke="hsl(228 20% 18%)" />
                    <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} />
                    <Radar dataKey="score" stroke="hsl(217 91% 60%)" fill="hsl(217 91% 60% / 0.2)" strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-l-primary/30 pl-3">{narratives?.radar}</p>
              </motion.div>

              {/* KPI Comparison */}
              <div className="lg:col-span-1"><KPIComparison /></div>

              {/* Risk Volatility */}
              <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="glass-card p-6 rounded-xl cursor-pointer" onClick={() => openDrillDown("Risk Volatility", "line")}>
                <h3 className="font-display text-sm font-semibold mb-4 text-foreground">Risk Volatility Index (30d) <span className="text-xs text-muted-foreground font-normal ml-1">(click to drill down)</span></h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={risk}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(228 20% 18%)" />
                    <XAxis dataKey="date" tick={{ fill: "hsl(215 20% 55%)", fontSize: 10 }} interval={4} />
                    <YAxis tick={{ fill: "hsl(215 20% 55%)", fontSize: 11 }} />
                    <Tooltip contentStyle={{ background: "hsl(228 25% 10%)", border: "1px solid hsl(228 20% 18%)", borderRadius: 8, color: "hsl(210 40% 95%)" }} />
                    <Area type="monotone" dataKey="value" stroke="hsl(0 72% 51%)" fill="hsl(0 72% 51% / 0.15)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
                <p className="text-xs text-muted-foreground mt-3 italic border-l-2 border-l-destructive/30 pl-3">{narratives?.risk}</p>
              </motion.div>
            </div>
          </>
        )}

        {/* Export Actions */}
        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button onClick={() => setReportBuilderOpen(true)} className="glass-card-hover px-5 py-2 rounded-lg text-sm text-foreground flex items-center gap-2">
            <FileText className="w-4 h-4" /> Build Report
          </button>
          {[
            { label: "Dashboard Snapshot", icon: FileText, key: "snapshot" },
            { label: "Alerts Log", icon: FileText, key: "alerts" },
            { label: "Download Report", icon: Download, key: "report" },
          ].map(btn => (
            <button key={btn.key} onClick={() => handleExport(btn.label)} disabled={exporting === btn.label} className="glass-card-hover px-5 py-2 rounded-lg text-sm text-foreground flex items-center gap-2 disabled:opacity-50">
              {exporting === btn.label ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
              ) : (
                <btn.icon className="w-4 h-4" />
              )}
              {exporting === btn.label ? "Exporting..." : btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Modals */}
      <DrillDownModal open={drillDown.open} onClose={() => setDrillDown(d => ({ ...d, open: false }))} title={drillDown.title} chartType={drillDown.chartType} />
      <PulseDecomposition open={pulseModalOpen} onClose={() => setPulseModalOpen(false)} pulseScore={pulse?.pulseScore ?? 0} />
      <ReportBuilder open={reportBuilderOpen} onClose={() => setReportBuilderOpen(false)} />
    </div>
  );
};

export default Dashboard;

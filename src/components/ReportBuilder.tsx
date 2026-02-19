import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, Download, Eye, Check } from "lucide-react";
import { useApp } from "@/context/AppContext";

const availableMetrics = [
  "Pulse Score",
  "Risk Index",
  "Stability Index",
  "Momentum Index",
  "Sentiment Index",
  "Revenue Forecast",
  "Customer Churn",
  "Workforce Sentiment",
  "Operational Efficiency",
  "Financial Stability",
];

const timeRanges = ["7d", "30d", "90d", "1y"];

interface ReportBuilderProps {
  open: boolean;
  onClose: () => void;
}

const ReportBuilder = ({ open, onClose }: ReportBuilderProps) => {
  const { setReportConfig, generateReport } = useApp();
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(["Pulse Score", "Risk Index", "Revenue Forecast"]);
  const [timeRange, setTimeRange] = useState("30d");
  const [title, setTitle] = useState("Executive Dashboard Report");
  const [showPreview, setShowPreview] = useState(false);

  const toggleMetric = (metric: string) => {
    setSelectedMetrics(prev =>
      prev.includes(metric) ? prev.filter(m => m !== metric) : [...prev, metric]
    );
  };

  const handleGenerate = () => {
    setReportConfig({ metrics: selectedMetrics, timeRange, title });
    generateReport();
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25 }}
            onClick={e => e.stopPropagation()}
            className="glass-card p-6 rounded-2xl w-full max-w-lg max-h-[80vh] overflow-y-auto gradient-border"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <h2 className="font-display text-lg font-bold gradient-text">Report Builder</h2>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-muted transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Report Title */}
            <div className="mb-6">
              <label className="text-sm text-foreground mb-2 block font-medium">Report Title</label>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-muted/50 border border-border rounded-lg px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary transition-colors"
              />
            </div>

            {/* Time Range */}
            <div className="mb-6">
              <label className="text-sm text-foreground mb-2 block font-medium">Time Range</label>
              <div className="flex gap-2">
                {timeRanges.map(tr => (
                  <button
                    key={tr}
                    onClick={() => setTimeRange(tr)}
                    className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                      timeRange === tr ? "gradient-primary text-primary-foreground" : "glass-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tr}
                  </button>
                ))}
              </div>
            </div>

            {/* Metrics Selection */}
            <div className="mb-6">
              <label className="text-sm text-foreground mb-2 block font-medium">
                Select Metrics ({selectedMetrics.length}/{availableMetrics.length})
              </label>
              <div className="grid grid-cols-2 gap-2">
                {availableMetrics.map(metric => (
                  <button
                    key={metric}
                    onClick={() => toggleMetric(metric)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all text-left ${
                      selectedMetrics.includes(metric)
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "glass-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {selectedMetrics.includes(metric) && <Check className="w-3 h-3 flex-shrink-0" />}
                    {metric}
                  </button>
                ))}
              </div>
            </div>

            {/* Preview */}
            {showPreview && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mb-6 p-4 rounded-lg bg-muted/30 border border-border/50"
              >
                <h4 className="text-sm font-semibold text-foreground mb-2">Report Preview</h4>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><span className="text-foreground font-medium">Title:</span> {title}</p>
                  <p><span className="text-foreground font-medium">Time Range:</span> {timeRange}</p>
                  <p><span className="text-foreground font-medium">Metrics:</span> {selectedMetrics.join(", ")}</p>
                  <p><span className="text-foreground font-medium">Generated:</span> {new Date().toLocaleString()}</p>
                  <p className="mt-2 italic">Report includes trend analysis, KPI summaries, and AI-generated narrative for each metric.</p>
                </div>
              </motion.div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex-1 glass-card-hover py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 text-foreground"
              >
                <Eye className="w-4 h-4" /> {showPreview ? "Hide Preview" : "Preview"}
              </button>
              <button
                onClick={handleGenerate}
                disabled={selectedMetrics.length === 0}
                className="flex-1 gradient-primary text-primary-foreground py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <Download className="w-4 h-4" /> Generate Report
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReportBuilder;

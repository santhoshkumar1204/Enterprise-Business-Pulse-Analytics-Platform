import { useEffect, useState } from "react";

interface PulseGaugeProps {
  score: number;
  size?: number;
  label?: string;
}

const PulseGauge = ({ score, size = 180, label = "Pulse Score" }: PulseGaugeProps) => {
  const [animScore, setAnimScore] = useState(0);
  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius;
  const offset = circumference - (animScore / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimScore(score), 200);
    return () => clearTimeout(timer);
  }, [score]);

  const color = score >= 70 ? "hsl(var(--success))" : score >= 40 ? "hsl(var(--warning))" : "hsl(var(--destructive))";

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size / 2 + 20} viewBox={`0 0 ${size} ${size / 2 + 20}`}>
        {/* Background arc */}
        <path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Value arc */}
        <path
          d={`M 10 ${size / 2 + 10} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2 + 10}`}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1), stroke 0.5s" }}
          filter="url(#glow)"
        />
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <text x={size / 2} y={size / 2} textAnchor="middle" className="fill-foreground font-display text-3xl font-bold">{Math.round(animScore)}</text>
      </svg>
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  );
};

export default PulseGauge;

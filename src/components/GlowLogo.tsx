import synapseLogo from "@/assets/synapse-logo.png";

interface GlowLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = { sm: "w-10 h-10", md: "w-20 h-20", lg: "w-36 h-36" };

const GlowLogo = ({ size = "md", className = "" }: GlowLogoProps) => (
  <div className={`rounded-full glow-logo p-1 ${className}`}>
    <img src={synapseLogo} alt="Synapse" className={`${sizes[size]} rounded-full object-cover`} />
  </div>
);

export default GlowLogo;

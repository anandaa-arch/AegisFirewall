import { motion } from "framer-motion";
import aegisLogo from "@/assets/aegis-logo.png";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

interface ShieldCoreProps {
  status: SystemStatus;
}

const ShieldCore = ({ status }: ShieldCoreProps) => {
  const getStatusColor = () => {
    switch (status) {
      case "safe":
        return "bg-safe";
      case "threat":
        return "bg-threat";
      default:
        return "bg-foreground";
    }
  };

  const getBorderColor = () => {
    switch (status) {
      case "safe":
        return "border-safe";
      case "threat":
        return "border-threat";
      default:
        return "border-foreground/20";
    }
  };

  const getGlowClass = () => {
    switch (status) {
      case "safe":
        return "safe-glow";
      case "threat":
        return "threat-glow";
      default:
        return "";
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Main container - Angular shape */}
      <motion.div
        className={`relative w-72 h-72 bg-card ${getGlowClass()}`}
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Inner border effect */}
        <div 
          className={`absolute inset-2 border ${getBorderColor()}`}
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        />

        {/* Decorative dots */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className={`w-1.5 h-1.5 rounded-full ${status === "scanning" ? getStatusColor() : "bg-foreground/30"}`}
              animate={status === "scanning" ? { opacity: [0.3, 1, 0.3] } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, repeat: Infinity }}
            />
          ))}
        </div>

        {/* Center Logo */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className={`relative ${status === "threat" ? "glitch-effect" : ""}`}
            animate={
              status === "scanning"
                ? { scale: [1, 1.05, 1] }
                : {}
            }
            transition={{ duration: 0.8, repeat: status === "scanning" ? Infinity : 0 }}
          >
            <img
              src={aegisLogo}
              alt="Aegis"
              className="w-24 h-auto"
              style={{
                filter: status === "safe"
                  ? "brightness(0) saturate(100%) invert(52%) sepia(87%) saturate(403%) hue-rotate(88deg) brightness(94%) contrast(91%)"
                  : status === "threat"
                  ? "brightness(0) saturate(100%) invert(32%) sepia(98%) saturate(2671%) hue-rotate(347deg) brightness(91%) contrast(101%)"
                  : "brightness(0)",
              }}
            />
          </motion.div>
        </div>

        {/* Scanning line effect */}
        {status === "scanning" && (
          <motion.div
            className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-foreground to-transparent"
            initial={{ top: "20%" }}
            animate={{ top: "80%" }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        )}

        {/* Bottom decorative element */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-px bg-foreground/20" />
            <div className={`w-2 h-2 ${getStatusColor()}`} style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }} />
            <div className="w-8 h-px bg-foreground/20" />
          </div>
        </div>
      </motion.div>

      {/* Outer rotating ring */}
      <motion.div
        className={`absolute w-80 h-80 border ${getBorderColor()}`}
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
        animate={{ rotate: status === "scanning" ? 360 : 0 }}
        transition={{ 
          duration: status === "scanning" ? 4 : 0, 
          repeat: status === "scanning" ? Infinity : 0, 
          ease: "linear" 
        }}
      />

      {/* Corner accents */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
        <div className={`w-px h-4 ${getStatusColor()}`} />
        <div className={`w-2 h-2 rounded-full ${getStatusColor()}`} />
      </div>
    </div>
  );
};

export default ShieldCore;

import { motion } from "framer-motion";
import aegisLogo from "@/assets/aegis-logo.png";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

interface ShieldCoreProps {
  status: SystemStatus;
}

const ShieldCore = ({ status }: ShieldCoreProps) => {
  const getColorFilter = () => {
    switch (status) {
      case "safe":
        return "brightness(0) saturate(100%) invert(58%) sepia(89%) saturate(494%) hue-rotate(88deg) brightness(95%) contrast(92%)";
      case "threat":
        return "brightness(0) saturate(100%) invert(19%) sepia(95%) saturate(6932%) hue-rotate(358deg) brightness(102%) contrast(117%)";
      case "scanning":
        return "brightness(0) saturate(100%) invert(84%) sepia(47%) saturate(1277%) hue-rotate(127deg) brightness(103%) contrast(103%)";
      default:
        return "brightness(0) saturate(100%) invert(84%) sepia(47%) saturate(1277%) hue-rotate(127deg) brightness(103%) contrast(103%)";
    }
  };

  const getGlowClass = () => {
    switch (status) {
      case "safe":
        return "drop-shadow-[0_0_30px_rgba(0,200,83,0.6)] drop-shadow-[0_0_60px_rgba(0,200,83,0.3)]";
      case "threat":
        return "drop-shadow-[0_0_30px_rgba(255,0,0,0.7)] drop-shadow-[0_0_60px_rgba(255,0,0,0.4)]";
      default:
        return "drop-shadow-[0_0_30px_rgba(0,255,255,0.5)] drop-shadow-[0_0_60px_rgba(0,255,255,0.25)]";
    }
  };

  const getBorderColor = () => {
    switch (status) {
      case "safe":
        return "border-safe";
      case "threat":
        return "border-threat";
      default:
        return "border-cyan-glow/50";
    }
  };

  const getAccentColor = () => {
    switch (status) {
      case "safe":
        return "bg-safe";
      case "threat":
        return "bg-threat";
      default:
        return "bg-cyan-glow";
    }
  };

  const rotationSpeed = status === "scanning" ? 3 : 30;

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Ring 3 - Decorative */}
      <motion.div
        className={`absolute w-80 h-80 rounded-full border ${getBorderColor()} opacity-15`}
        animate={{ rotate: 360 }}
        transition={{ duration: rotationSpeed * 2.5, repeat: Infinity, ease: "linear" }}
      />

      {/* Outer Ring 2 - With corner markers */}
      <motion.div
        className={`absolute w-72 h-72 rounded-full border ${getBorderColor()} opacity-25`}
        animate={{ rotate: -360 }}
        transition={{ duration: rotationSpeed * 1.8, repeat: Infinity, ease: "linear" }}
      >
        {/* Corner accent dots */}
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <div
            key={angle}
            className={`absolute w-2 h-2 rounded-full ${getAccentColor()}`}
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${angle}deg) translateX(144px) translateY(-50%)`,
            }}
          />
        ))}
      </motion.div>

      {/* Outer Ring 1 - Main glow ring */}
      <motion.div
        className={`absolute w-64 h-64 rounded-full border-2 ${getBorderColor()}`}
        style={{
          boxShadow: status === "safe" 
            ? "0 0 30px rgba(0,200,83,0.3), inset 0 0 20px rgba(0,200,83,0.1)"
            : status === "threat"
            ? "0 0 30px rgba(255,0,0,0.4), inset 0 0 20px rgba(255,0,0,0.1)"
            : "0 0 30px rgba(0,255,255,0.3), inset 0 0 20px rgba(0,255,255,0.1)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: rotationSpeed, repeat: Infinity, ease: "linear" }}
      >
        {/* Tech line markers */}
        {[45, 135, 225, 315].map((angle) => (
          <div
            key={angle}
            className={`absolute h-6 w-0.5 ${getAccentColor()} opacity-50`}
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${angle}deg) translateY(-130px)`,
              transformOrigin: "center center",
            }}
          />
        ))}
      </motion.div>

      {/* Pulsing Ring */}
      <motion.div
        className={`absolute w-56 h-56 rounded-full border ${getBorderColor()}`}
        animate={{
          scale: status === "scanning" ? [1, 1.12, 1] : [1, 1.03, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: status === "scanning" ? 0.6 : 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Inner Glow Background */}
      <motion.div
        className="absolute w-48 h-48 rounded-full"
        style={{
          background: status === "safe"
            ? "radial-gradient(circle, rgba(0,200,83,0.12) 0%, rgba(0,200,83,0.03) 60%, transparent 100%)"
            : status === "threat"
            ? "radial-gradient(circle, rgba(255,0,0,0.15) 0%, rgba(255,0,0,0.04) 60%, transparent 100%)"
            : "radial-gradient(circle, rgba(0,255,255,0.08) 0%, rgba(0,255,255,0.02) 60%, transparent 100%)",
        }}
      />

      {/* Logo Container */}
      <motion.div
        className={`relative w-36 h-36 flex items-center justify-center ${status === "threat" ? "glitch-effect" : ""}`}
        animate={
          status === "scanning"
            ? { 
                scale: [1, 1.05, 1],
                rotate: [0, 2, -2, 0],
              }
            : {}
        }
        transition={{
          duration: 0.8,
          repeat: status === "scanning" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        {/* The Logo */}
        <motion.img
          src={aegisLogo}
          alt="Aegis Shield"
          className={`w-28 h-auto ${getGlowClass()}`}
          style={{
            filter: getColorFilter(),
          }}
          animate={
            status === "scanning"
              ? { opacity: [1, 0.7, 1] }
              : {}
          }
          transition={{
            duration: 0.5,
            repeat: status === "scanning" ? Infinity : 0,
          }}
        />
      </motion.div>

      {/* Scanning overlay effect */}
      {status === "scanning" && (
        <motion.div
          className="absolute w-48 h-48 overflow-hidden rounded-full pointer-events-none"
        >
          <motion.div
            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-glow to-transparent"
            initial={{ top: "-4px" }}
            animate={{ top: "192px" }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      )}

      {/* Hexagon Pattern Overlay */}
      <motion.svg 
        className="absolute w-56 h-56 opacity-10" 
        viewBox="0 0 100 100"
        animate={{ rotate: -360 }}
        transition={{ duration: rotationSpeed * 4, repeat: Infinity, ease: "linear" }}
      >
        <polygon
          points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
          fill="none"
          stroke={status === "safe" ? "#00c853" : status === "threat" ? "#ff0000" : "#00ffff"}
          strokeWidth="0.5"
        />
      </motion.svg>
    </div>
  );
};

export default ShieldCore;

import { motion } from "framer-motion";
import { Shield, Lock, Scan } from "lucide-react";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

interface ShieldCoreProps {
  status: SystemStatus;
}

const ShieldCore = ({ status }: ShieldCoreProps) => {
  const getColorClass = () => {
    switch (status) {
      case "safe":
        return "text-safe";
      case "threat":
        return "text-threat";
      case "scanning":
        return "text-cyan-glow";
      default:
        return "text-cyan-glow";
    }
  };

  const getGlowClass = () => {
    switch (status) {
      case "safe":
        return "glow-green";
      case "threat":
        return "glow-red";
      default:
        return "glow-cyan";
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

  const rotationSpeed = status === "scanning" ? 2 : 20;

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer Ring 3 */}
      <motion.div
        className={`absolute w-80 h-80 rounded-full border-2 ${getBorderColor()} opacity-20`}
        animate={{ rotate: 360 }}
        transition={{ duration: rotationSpeed * 2, repeat: Infinity, ease: "linear" }}
      />

      {/* Outer Ring 2 */}
      <motion.div
        className={`absolute w-72 h-72 rounded-full border ${getBorderColor()} opacity-30`}
        animate={{ rotate: -360 }}
        transition={{ duration: rotationSpeed * 1.5, repeat: Infinity, ease: "linear" }}
      >
        {/* Ring decorations */}
        {[0, 90, 180, 270].map((angle) => (
          <div
            key={angle}
            className={`absolute w-3 h-3 rounded-full ${status === "safe" ? "bg-safe" : status === "threat" ? "bg-threat" : "bg-cyan-glow"}`}
            style={{
              top: "50%",
              left: "50%",
              transform: `rotate(${angle}deg) translateX(144px) translateY(-50%)`,
            }}
          />
        ))}
      </motion.div>

      {/* Outer Ring 1 */}
      <motion.div
        className={`absolute w-64 h-64 rounded-full border-2 ${getBorderColor()} ${getGlowClass()}`}
        animate={{ rotate: 360 }}
        transition={{ duration: rotationSpeed, repeat: Infinity, ease: "linear" }}
      >
        {/* Tech Lines */}
        {[45, 135, 225, 315].map((angle) => (
          <div
            key={angle}
            className={`absolute h-8 w-0.5 ${status === "safe" ? "bg-safe/50" : status === "threat" ? "bg-threat/50" : "bg-cyan-glow/50"}`}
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
          scale: status === "scanning" ? [1, 1.1, 1] : [1, 1.02, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: status === "scanning" ? 0.5 : 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Inner Circle */}
      <motion.div
        className={`absolute w-48 h-48 rounded-full ${getGlowClass()} flex items-center justify-center`}
        style={{
          background: status === "safe"
            ? "radial-gradient(circle, rgba(0, 200, 83, 0.15) 0%, rgba(0, 200, 83, 0.05) 70%, transparent 100%)"
            : status === "threat"
            ? "radial-gradient(circle, rgba(255, 0, 0, 0.2) 0%, rgba(255, 0, 0, 0.05) 70%, transparent 100%)"
            : "radial-gradient(circle, rgba(0, 255, 255, 0.1) 0%, rgba(0, 255, 255, 0.02) 70%, transparent 100%)",
        }}
        animate={{
          scale: status === "scanning" ? [1, 1.05, 1] : 1,
        }}
        transition={{
          duration: 0.5,
          repeat: status === "scanning" ? Infinity : 0,
        }}
      >
        {/* Core Icon */}
        <motion.div
          className={`${getColorClass()} ${status === "threat" ? "glitch-effect" : ""}`}
          animate={status === "scanning" ? { rotate: 360 } : {}}
          transition={{ duration: 1, repeat: status === "scanning" ? Infinity : 0, ease: "linear" }}
        >
          {status === "scanning" ? (
            <Scan size={64} className="drop-shadow-lg" />
          ) : status === "safe" ? (
            <Lock size={64} className="drop-shadow-lg" />
          ) : (
            <Shield size={64} className="drop-shadow-lg" />
          )}
        </motion.div>
      </motion.div>

      {/* Hexagon Pattern Overlay */}
      <svg className="absolute w-52 h-52 opacity-10" viewBox="0 0 100 100">
        <motion.polygon
          points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          className={getColorClass()}
          animate={{ rotate: -360 }}
          transition={{ duration: rotationSpeed * 3, repeat: Infinity, ease: "linear" }}
        />
      </svg>
    </div>
  );
};

export default ShieldCore;

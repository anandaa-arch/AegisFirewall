import { motion, AnimatePresence } from "framer-motion";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

interface StatusDisplayProps {
  status: SystemStatus;
  analysisResult?: string;
}

const StatusDisplay = ({ status, analysisResult }: StatusDisplayProps) => {
  const getStatusText = () => {
    switch (status) {
      case "scanning":
        return "DECRYPTING...";
      case "safe":
        return "PACKET VERIFIED";
      case "threat":
        return "THREAT NEUTRALIZED";
      default:
        return "SYSTEM IDLE";
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "safe":
        return "text-safe text-glow-green";
      case "threat":
        return "text-threat text-glow-red";
      case "scanning":
        return "text-cyan-glow text-glow-cyan";
      default:
        return "text-cyan-glow text-glow-cyan";
    }
  };

  const getSubtext = () => {
    switch (status) {
      case "scanning":
        return "Neural Engine Processing...";
      case "safe":
        return "Payload cleared for transmission";
      case "threat":
        return "Malicious content blocked";
      default:
        return "Awaiting payload for analysis";
    }
  };

  return (
    <div className="text-center mt-8">
      <AnimatePresence mode="wait">
        <motion.div
          key={status}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {/* Main Status */}
          <motion.h2
            className={`text-3xl md:text-4xl font-bold tracking-widest ${getStatusColor()} ${status === "threat" ? "glitch-effect" : ""}`}
            animate={status === "scanning" ? { opacity: [1, 0.5, 1] } : {}}
            transition={{ duration: 0.5, repeat: status === "scanning" ? Infinity : 0 }}
          >
            {getStatusText()}
          </motion.h2>

          {/* Subtext */}
          <motion.p
            className="mt-3 text-sm text-muted-foreground uppercase tracking-wider"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {getSubtext()}
          </motion.p>

          {/* Progress Indicator for Scanning */}
          {status === "scanning" && (
            <div className="mt-6 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-1 bg-cyan-glow/30 rounded-full overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-cyan-glow"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: 0.4,
                      delay: i * 0.15,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                    }}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {/* Result Badge */}
          {(status === "safe" || status === "threat") && (
            <motion.div
              className={`mt-6 inline-flex items-center gap-2 px-4 py-2 rounded border ${
                status === "safe"
                  ? "border-safe/50 bg-safe/10 text-safe"
                  : "border-threat/50 bg-threat/10 text-threat"
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.3 }}
            >
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase">
                {status === "safe" ? "Verified Safe" : "Blocked & Logged"}
              </span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StatusDisplay;

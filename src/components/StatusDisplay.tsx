import { motion, AnimatePresence } from "framer-motion";
import { Shield, CheckCircle, XCircle, Loader } from "lucide-react";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

interface StatusDisplayProps {
  status: SystemStatus;
}

const StatusDisplay = ({ status }: StatusDisplayProps) => {
  const getStatusText = () => {
    switch (status) {
      case "scanning":
        return "DECRYPTING";
      case "safe":
        return "VERIFIED";
      case "threat":
        return "BLOCKED";
      default:
        return "IDLE";
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case "scanning":
        return <Loader size={20} className="animate-spin" />;
      case "safe":
        return <CheckCircle size={20} />;
      case "threat":
        return <XCircle size={20} />;
      default:
        return <Shield size={20} />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case "safe":
        return "text-safe bg-safe/10 border-safe/30";
      case "threat":
        return "text-threat bg-threat/10 border-threat/30";
      default:
        return "text-foreground bg-foreground/5 border-foreground/20";
    }
  };

  const getSubtext = () => {
    switch (status) {
      case "scanning":
        return "Neural Engine Processing...";
      case "safe":
        return "Payload cleared for transmission";
      case "threat":
        return "Malicious content neutralized";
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
          className="flex flex-col items-center"
        >
          {/* Status Badge */}
          <motion.div
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg border ${getStatusColor()} ${status === "threat" ? "glitch-effect" : ""}`}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {getStatusIcon()}
            <span className="text-lg font-bold tracking-widest uppercase">
              {getStatusText()}
            </span>
          </motion.div>

          {/* Subtext */}
          <motion.p
            className="mt-4 text-sm text-muted-foreground uppercase tracking-wider"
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
                  className="w-8 h-1 bg-foreground/20 overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-foreground"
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default StatusDisplay;

import { motion } from "framer-motion";
import { Activity, Server, Shield, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { useEffect, useRef } from "react";

export interface LogEntry {
  id: string;
  timestamp: string;
  type: "system" | "info" | "success" | "warning" | "error";
  message: string;
}

interface LogPanelProps {
  logs: LogEntry[];
}

const LogPanel = ({ logs }: LogPanelProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getLogIcon = (type: LogEntry["type"]) => {
    switch (type) {
      case "system":
        return <Server size={12} />;
      case "success":
        return <CheckCircle2 size={12} />;
      case "warning":
        return <AlertTriangle size={12} />;
      case "error":
        return <XCircle size={12} />;
      default:
        return <Shield size={12} />;
    }
  };

  const getLogColor = (type: LogEntry["type"]) => {
    switch (type) {
      case "system":
        return "text-cyan-dim";
      case "success":
        return "text-safe";
      case "warning":
        return "text-yellow-400";
      case "error":
        return "text-threat";
      default:
        return "text-cyan-glow";
    }
  };

  const getTypeLabel = (type: LogEntry["type"]) => {
    switch (type) {
      case "system":
        return "SYS";
      case "success":
        return "OK";
      case "warning":
        return "WRN";
      case "error":
        return "ERR";
      default:
        return "INF";
    }
  };

  return (
    <motion.div
      className="glass-panel p-6 h-full flex flex-col"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Activity size={20} className="text-cyan-glow" />
        <span className="terminal-text uppercase tracking-widest text-xs">
          Live Logs
        </span>
        <div className="flex-1" />
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-cyan-glow"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <span>BUFFER: {logs.length}/100</span>
        <span className="text-cyan-glow">STREAMING</span>
      </div>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-glow/30 to-transparent mb-4" />

      {/* Log Container */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 scrollbar-thin scrollbar-thumb-cyan-glow/20 scrollbar-track-transparent pr-2"
      >
        {logs.map((log, index) => (
          <motion.div
            key={log.id}
            className="log-entry text-xs font-mono"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.02 }}
          >
            <div className="flex items-start gap-2">
              <span className="text-muted-foreground whitespace-nowrap">
                [{log.timestamp}]
              </span>
              <span className={`${getLogColor(log.type)} flex items-center gap-1`}>
                {getLogIcon(log.type)}
                <span>{getTypeLabel(log.type)}:</span>
              </span>
              <span className={`${getLogColor(log.type)} break-all`}>
                {log.message}
              </span>
            </div>
          </motion.div>
        ))}
        
        {/* Blinking cursor at end */}
        <motion.span
          className="text-cyan-glow text-xs"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          █
        </motion.span>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-cyan-glow/10 text-xs text-muted-foreground">
        <div className="flex justify-between items-center">
          <span>Azure Node: US-EAST-2</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-safe animate-pulse" />
            <span className="text-safe">CONNECTED</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LogPanel;

import { motion } from "framer-motion";
import { Activity, Server, CheckCircle2, XCircle, AlertTriangle, Circle } from "lucide-react";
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
        return <Server size={10} />;
      case "success":
        return <CheckCircle2 size={10} />;
      case "warning":
        return <AlertTriangle size={10} />;
      case "error":
        return <XCircle size={10} />;
      default:
        return <Circle size={10} />;
    }
  };

  const getLogColor = (type: LogEntry["type"]) => {
    switch (type) {
      case "success":
        return "text-safe";
      case "warning":
        return "text-yellow-600";
      case "error":
        return "text-threat";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <motion.div
      className="tech-panel-alt p-6 h-full flex flex-col"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Activity size={16} className="text-foreground" />
        <span className="terminal-text uppercase tracking-widest text-xs font-bold">
          Live Logs
        </span>
        <div className="flex-1" />
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-foreground"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <span className="font-mono">BUFFER: {logs.length}/100</span>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-safe animate-pulse" />
          <span className="text-safe">STREAMING</span>
        </div>
      </div>

      {/* Separator */}
      <div className="h-px bg-foreground/10 mb-4" />

      {/* Log Container */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto space-y-2 pr-2"
      >
        {logs.map((log, index) => (
          <motion.div
            key={log.id}
            className="text-[11px] font-mono"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: index * 0.02 }}
          >
            <div className="flex items-start gap-2">
              <span className="text-muted-foreground whitespace-nowrap">
                [{log.timestamp}]
              </span>
              <span className={`flex items-center gap-1 ${getLogColor(log.type)}`}>
                {getLogIcon(log.type)}
              </span>
              <span className={`${getLogColor(log.type)} break-all`}>
                {log.message}
              </span>
            </div>
          </motion.div>
        ))}
        
        {/* Blinking cursor */}
        <motion.span
          className="text-foreground text-xs inline-block w-2 h-4 bg-foreground"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-foreground/10">
        <div className="flex justify-between items-center text-[10px] text-muted-foreground">
          <span className="font-mono">Azure Node: US-EAST-2</span>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-safe" />
            <span className="text-safe font-mono">CONNECTED</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default LogPanel;

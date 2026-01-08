import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import TechDecorations from "@/components/TechDecorations";
import Header from "@/components/Header";
import InputPanel from "@/components/InputPanel";
import ShieldCore from "@/components/ShieldCore";
import StatusDisplay from "@/components/StatusDisplay";
import LogPanel, { LogEntry } from "@/components/LogPanel";

type SystemStatus = "idle" | "scanning" | "safe" | "threat";

const Index = () => {
  const [status, setStatus] = useState<SystemStatus>("idle");
  const [inputValue, setInputValue] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: "1",
      timestamp: "14:00:01",
      type: "system",
      message: "Aegis Sentinel Core initialized",
    },
    {
      id: "2",
      timestamp: "14:00:02",
      type: "system",
      message: "Connection established to Azure Node",
    },
    {
      id: "3",
      timestamp: "14:00:03",
      type: "info",
      message: "Neural Engine (Llama-3) loaded",
    },
    {
      id: "4",
      timestamp: "14:00:04",
      type: "success",
      message: "All security protocols active",
    },
    {
      id: "5",
      timestamp: "14:00:05",
      type: "system",
      message: "Awaiting incoming payload...",
    },
  ]);

  const generateTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  const addLog = useCallback((type: LogEntry["type"], message: string) => {
    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: generateTimestamp(),
      type,
      message,
    };
    setLogs((prev) => [...prev.slice(-50), newLog]);
  }, []);

  const handleScan = useCallback(async () => {
    if (!inputValue.trim()) return;

    setStatus("scanning");
    addLog("info", "Payload received - initiating scan");
    addLog("system", "Routing to Neural Engine...");

    await new Promise((resolve) => setTimeout(resolve, 800));
    addLog("system", "Decrypting payload structure...");

    await new Promise((resolve) => setTimeout(resolve, 600));
    addLog("info", "Running toxicity analysis...");

    await new Promise((resolve) => setTimeout(resolve, 600));
    addLog("system", "Cross-referencing threat database...");

    // Simulate random result
    const isSafe = Math.random() > 0.4;

    if (isSafe) {
      setStatus("safe");
      addLog("success", "Payload verified - no threats detected");
      addLog("success", "Forwarding to application layer");
      addLog("info", `Processed: "${inputValue.substring(0, 30)}${inputValue.length > 30 ? "..." : ""}"`);
    } else {
      setStatus("threat");
      addLog("error", "⚠ MALICIOUS CONTENT DETECTED");
      addLog("error", "Prompt injection attempt identified");
      addLog("warning", "Payload quarantined and logged");
      addLog("system", "Threat signature added to database");
    }

    // Reset after delay
    setTimeout(() => {
      setStatus("idle");
      setInputValue("");
      addLog("system", "System reset - awaiting next payload");
    }, 4000);
  }, [inputValue, addLog]);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Decorations */}
      <TechDecorations />

      {/* Status Overlay */}
      <AnimatePresence>
        {status === "threat" && (
          <motion.div
            className="fixed inset-0 bg-threat/5 pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        {status === "safe" && (
          <motion.div
            className="fixed inset-0 bg-safe/5 pointer-events-none z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-20 min-h-screen flex flex-col p-6 md:p-8 gap-6">
        {/* Header */}
        <Header />

        {/* Main Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[600px]">
          {/* Left Panel - Input */}
          <div className="lg:col-span-3 h-full">
            <InputPanel
              inputValue={inputValue}
              setInputValue={setInputValue}
              onScan={handleScan}
              isScanning={status === "scanning"}
            />
          </div>

          {/* Center Panel - Shield Core */}
          <div className="lg:col-span-6 h-full">
            <motion.div
              className="tech-panel h-full flex flex-col items-center justify-center py-12 px-6 relative"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Number badge */}
              <div className="absolute top-6 left-8 flex items-center gap-2">
                <span className="text-5xl font-bold text-foreground/10">04</span>
              </div>

              {/* QR code decoration */}
              <div className="absolute top-6 right-8">
                <div className="w-12 h-12 grid grid-cols-4 gap-0.5">
                  {[0,1,1,0,1,0,0,1,1,1,0,1,0,1,1,0].map((v, i) => (
                    <div 
                      key={i} 
                      className={`${v ? 'bg-foreground' : 'bg-transparent'}`} 
                    />
                  ))}
                </div>
              </div>

              {/* Shield Core */}
              <ShieldCore status={status} />

              {/* Status Display */}
              <StatusDisplay status={status} />

              {/* Bottom decoration */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4">
                <div className="diagonal-stripes w-16 h-3" />
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-foreground/30" />
                  ))}
                </div>
                <div className="diagonal-stripes w-16 h-3" />
              </div>
            </motion.div>
          </div>

          {/* Right Panel - Logs */}
          <div className="lg:col-span-3 h-full">
            <LogPanel logs={logs} />
          </div>
        </div>

        {/* Footer */}
        <motion.footer
          className="text-center py-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground tracking-widest">
            <span>AEGIS SENTINEL CORE</span>
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
            <span>SOVEREIGN INFRASTRUCTURE</span>
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
            <span>ZERO-TRUST ARCHITECTURE</span>
          </div>
        </motion.footer>
      </div>
    </div>
  );
};

export default Index;

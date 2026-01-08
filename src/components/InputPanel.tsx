import { motion } from "framer-motion";
import { Terminal, Zap, Radio, Circle } from "lucide-react";

interface InputPanelProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  onScan: () => void;
  isScanning: boolean;
}

const InputPanel = ({ inputValue, setInputValue, onScan, isScanning }: InputPanelProps) => {
  return (
    <motion.div
      className="tech-panel p-6 h-full flex flex-col"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Circle size={8} className="fill-foreground text-foreground" />
          <Circle size={6} className="fill-foreground/40 text-foreground/40" />
        </div>
        <span className="terminal-text uppercase tracking-widest text-xs font-bold">
          Input Stream
        </span>
        <div className="flex-1" />
        <span className="text-[10px] text-muted-foreground">01</span>
      </div>

      {/* Barcode decoration */}
      <div className="h-4 barcode w-full mb-4 opacity-30" />

      {/* Status indicators */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Radio size={12} />
          <span className="font-mono">PORT: 8443</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap size={12} className="text-safe" />
          <span className="text-safe">ENCRYPTED</span>
        </div>
      </div>

      {/* Separator with dots */}
      <div className="flex items-center gap-2 mb-4">
        <div className="flex-1 h-px bg-foreground/10" />
        <div className="flex gap-1">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="w-1 h-1 rounded-full bg-foreground/30" />
          ))}
        </div>
        <div className="flex-1 h-px bg-foreground/10" />
      </div>

      {/* Terminal Input */}
      <div className="flex-1 relative">
        <div className="absolute top-3 left-3 text-muted-foreground text-sm select-none font-mono">
          {">_"}
        </div>
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="// AWAITING INCOMING PAYLOAD..."
          className="w-full h-full resize-none bg-secondary border border-foreground/10 p-3 pl-10 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground/30 transition-all"
          style={{
            clipPath: "polygon(0 8px, 8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%)",
          }}
          disabled={isScanning}
        />
      </div>

      {/* Scan Button */}
      <motion.button
        className="scan-button mt-4 flex items-center justify-center gap-3"
        onClick={onScan}
        disabled={isScanning || !inputValue.trim()}
        whileHover={{ scale: isScanning ? 1 : 1.02 }}
        whileTap={{ scale: isScanning ? 1 : 0.98 }}
      >
        {isScanning ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              <Zap size={18} />
            </motion.div>
            <span>Analyzing...</span>
          </>
        ) : (
          <>
            <Zap size={18} />
            <span>Initiate Scan</span>
          </>
        )}
      </motion.button>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-foreground/10 flex justify-between items-center">
        <span className="text-[10px] text-muted-foreground font-mono">AEGIS-7</span>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 rounded-full bg-foreground/30" />
          <span className="text-[10px] text-muted-foreground font-mono">v2.1.0</span>
        </div>
      </div>
    </motion.div>
  );
};

export default InputPanel;

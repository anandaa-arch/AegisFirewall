import { motion } from "framer-motion";
import { Terminal, Zap, Radio } from "lucide-react";

interface InputPanelProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  onScan: () => void;
  isScanning: boolean;
}

const InputPanel = ({ inputValue, setInputValue, onScan, isScanning }: InputPanelProps) => {
  return (
    <motion.div
      className="glass-panel p-6 h-full flex flex-col"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Terminal size={20} className="text-cyan-glow" />
        <span className="terminal-text uppercase tracking-widest text-xs">
          Input Stream
        </span>
        <div className="flex-1" />
        <motion.div
          className="w-2 h-2 rounded-full bg-cyan-glow"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        />
      </div>

      {/* Status Bar */}
      <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Radio size={12} className="text-cyan-glow" />
          <span>PORT: 8443</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap size={12} className="text-safe" />
          <span>ENCRYPTED</span>
        </div>
      </div>

      {/* Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-glow/30 to-transparent mb-4" />

      {/* Terminal Input */}
      <div className="flex-1 relative">
        <div className="absolute top-3 left-3 text-cyan-dim text-sm select-none">
          {">"}
        </div>
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="// AWAITING INCOMING PAYLOAD..."
          className="w-full h-full resize-none bg-black/40 border border-cyan-glow/20 rounded p-3 pl-8 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-cyan-glow/50 focus:ring-1 focus:ring-cyan-glow/20 transition-all"
          disabled={isScanning}
        />
        
        {/* Blinking Cursor Effect */}
        {!inputValue && !isScanning && (
          <motion.span
            className="absolute top-3 left-8 text-cyan-glow"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            █
          </motion.span>
        )}
      </div>

      {/* Scan Button */}
      <motion.button
        className="scan-button mt-4 rounded flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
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

      {/* Footer Info */}
      <div className="mt-4 pt-4 border-t border-cyan-glow/10 text-xs text-muted-foreground">
        <div className="flex justify-between">
          <span>Protocol: AEGIS-7</span>
          <span className="text-cyan-glow">v2.1.0</span>
        </div>
      </div>
    </motion.div>
  );
};

export default InputPanel;

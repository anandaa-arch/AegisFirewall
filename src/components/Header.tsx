import { motion } from "framer-motion";
import { Wifi, Clock, Cpu } from "lucide-react";
import { useEffect, useState } from "react";
import aegisLogo from "@/assets/aegis-logo.png";

const Header = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <motion.header
      className="glass-panel px-6 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <motion.div
            className="relative"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <img 
              src={aegisLogo} 
              alt="Aegis" 
              className="w-8 h-auto drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]"
              style={{
                filter: "brightness(0) saturate(100%) invert(84%) sepia(47%) saturate(1277%) hue-rotate(127deg) brightness(103%) contrast(103%)",
              }}
            />
            <motion.div
              className="absolute inset-0 bg-cyan-glow/20 rounded-full blur-xl"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-glow-cyan text-foreground">
              AEGIS SENTINEL
            </h1>
            <p className="text-xs text-muted-foreground tracking-widest">
              COGNITIVE FIREWALL v2.1
            </p>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="hidden md:flex items-center gap-8 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock size={14} className="text-cyan-glow" />
            <span className="font-mono">{formatTime(time)}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Wifi size={14} className="text-safe" />
            </motion.div>
            <span className="text-safe">ONLINE</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Cpu size={14} className="text-cyan-glow" />
            <span>LLAMA-3 ACTIVE</span>
          </div>
        </div>

        {/* Right Badge */}
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded border border-cyan-glow/30 bg-black/40">
          <div className="w-2 h-2 rounded-full bg-safe animate-pulse" />
          <span className="text-xs text-muted-foreground">
            AZURE SECURE
          </span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

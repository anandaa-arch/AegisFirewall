import { motion } from "framer-motion";
import { Wifi, Clock, Cpu, Circle } from "lucide-react";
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
      className="tech-panel px-6 py-4"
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
              className="w-8 h-auto"
              style={{ filter: "brightness(0)" }}
            />
          </motion.div>
          <div>
            <h1 className="text-xl font-bold tracking-wider text-foreground">
              AEGIS SENTINEL
            </h1>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="tracking-widest">COGNITIVE FIREWALL</span>
              <div className="w-1 h-1 rounded-full bg-foreground/30" />
              <span>v2.1</span>
            </div>
          </div>
        </div>

        {/* Status Indicators */}
        <div className="hidden md:flex items-center gap-8 text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock size={14} />
            <span className="font-mono">{formatTime(time)}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Wifi size={14} className="text-safe" />
            </motion.div>
            <span className="text-safe font-mono">ONLINE</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Cpu size={14} />
            <span className="font-mono">LLAMA-3</span>
          </div>
        </div>

        {/* Right Badge */}
        <div className="hidden lg:flex items-center gap-3 px-4 py-2 tech-panel-black">
          <Circle size={8} className="fill-safe text-safe" />
          <span className="text-xs font-mono tracking-wider">
            AZURE SECURE
          </span>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;

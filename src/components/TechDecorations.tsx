import { motion } from "framer-motion";

const TechDecorations = () => {
  return (
    <>
      {/* Dot Grid Background */}
      <div className="fixed inset-0 dot-grid opacity-50 pointer-events-none" />
      
      {/* Corner Technical Markers */}
      <div className="fixed top-6 left-6 flex items-center gap-2 pointer-events-none">
        <div className="w-2 h-2 rounded-full bg-foreground" />
        <div className="w-2 h-2 rounded-full bg-foreground/40" />
        <div className="w-8 h-0.5 bg-foreground/20" />
      </div>
      
      <div className="fixed top-6 right-6 flex items-center gap-2 pointer-events-none">
        <div className="w-8 h-0.5 bg-foreground/20" />
        <div className="w-2 h-2 rounded-full bg-foreground/40" />
        <div className="w-2 h-2 rounded-full bg-foreground" />
      </div>
      
      <div className="fixed bottom-6 left-6 flex flex-col gap-1 pointer-events-none">
        <div className="w-6 h-0.5 bg-foreground/30" />
        <div className="w-4 h-0.5 bg-foreground/20" />
        <div className="w-2 h-0.5 bg-foreground/10" />
      </div>
      
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-1 pointer-events-none">
        <div className="w-6 h-0.5 bg-foreground/30" />
        <div className="w-4 h-0.5 bg-foreground/20" />
        <div className="w-2 h-0.5 bg-foreground/10" />
      </div>

      {/* Side measurement marks */}
      <div className="fixed top-1/2 left-4 -translate-y-1/2 flex flex-col gap-3 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-3 h-px bg-foreground/20" />
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
          </div>
        ))}
      </div>
      
      <div className="fixed top-1/2 right-4 -translate-y-1/2 flex flex-col gap-3 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-foreground/30" />
            <div className="w-3 h-px bg-foreground/20" />
          </div>
        ))}
      </div>

      {/* Floating accent elements */}
      <motion.div
        className="fixed top-20 right-20 w-12 h-12 border border-foreground/10 pointer-events-none"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
    </>
  );
};

export default TechDecorations;

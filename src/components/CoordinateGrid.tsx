import { motion } from "framer-motion";

const CoordinateGrid = () => {
  return (
    <>
      {/* Animated Coordinate Grid */}
      <div className="coordinate-grid" />
      
      {/* Scanline Effect */}
      <div className="scanline" />
      
      {/* Ambient Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-cyan-glow/30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              opacity: 0,
            }}
            animate={{
              y: [null, Math.random() * window.innerHeight],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
      
      {/* Corner Brackets */}
      <div className="fixed top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-cyan-glow/30 pointer-events-none" />
      <div className="fixed top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-cyan-glow/30 pointer-events-none" />
      <div className="fixed bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-cyan-glow/30 pointer-events-none" />
      <div className="fixed bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-cyan-glow/30 pointer-events-none" />
    </>
  );
};

export default CoordinateGrid;

import { motion } from "motion/react";

export function StarryBackground() {
  // Generate random stars
  const generateStars = (count: number, size: string) => {
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 3}s`,
      animationDuration: `${2 + Math.random() * 3}s`,
      size,
    }));
  };

  const smallStars = generateStars(150, "2px");
  const mediumStars = generateStars(80, "3px");
  const largeStars = generateStars(40, "4px");

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Deep space gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-slate-950/40 to-slate-950/60" />
      
      {/* Nebula effect - more vibrant */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-800/20 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-800/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-emerald-900/10 rounded-full blur-[100px]" />
      
      {/* Small stars layer */}
      {smallStars.map((star) => (
        <motion.div
          key={`small-${star.id}`}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,255,255,0.8) 50%, transparent 100%)",
            boxShadow: "0 0 8px rgba(255, 255, 255, 0.8), 0 0 4px rgba(255, 255, 255, 0.6)",
          }}
          animate={{
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: parseFloat(star.animationDuration),
            delay: parseFloat(star.animationDelay),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Medium stars layer */}
      {mediumStars.map((star) => (
        <motion.div
          key={`medium-${star.id}`}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            background: "radial-gradient(circle, rgba(200,220,255,1) 0%, rgba(200,220,255,0.9) 50%, transparent 100%)",
            boxShadow: "0 0 12px rgba(200, 220, 255, 1), 0 0 6px rgba(255, 255, 255, 0.8)",
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: parseFloat(star.animationDuration),
            delay: parseFloat(star.animationDelay),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Large stars layer */}
      {largeStars.map((star) => (
        <motion.div
          key={`large-${star.id}`}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(180,200,255,0.9) 40%, transparent 100%)",
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 2, 1],
            boxShadow: [
              "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(200, 220, 255, 0.5)",
              "0 0 20px rgba(255, 255, 255, 1), 0 0 40px rgba(200, 220, 255, 0.8)",
              "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(200, 220, 255, 0.5)",
            ],
          }}
          transition={{
            duration: parseFloat(star.animationDuration),
            delay: parseFloat(star.animationDelay),
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      
      {/* Shooting stars */}
      {[1, 2, 3, 4].map((i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 60}%`,
            top: `${Math.random() * 40}%`,
            background: "radial-gradient(circle, white, transparent)",
            boxShadow: "0 0 10px rgba(255, 255, 255, 1)",
          }}
          animate={{
            x: [0, 250],
            y: [0, 250],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 1.5,
            delay: i * 6,
            repeat: Infinity,
            repeatDelay: 12,
            ease: "easeOut",
          }}
        >
          <div className="absolute w-24 h-0.5 bg-gradient-to-r from-white via-blue-200 to-transparent -rotate-45 blur-sm" />
        </motion.div>
      ))}
      
      {/* Milky Way effect */}
      <div className="absolute top-1/4 left-0 right-0 h-40 bg-gradient-to-r from-transparent via-slate-200/8 to-transparent rotate-[-30deg] blur-sm" />
      
      {/* Additional twinkling overlay */}
      <div className="absolute inset-0 opacity-40">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={`twinkle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-white"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: "0 0 6px rgba(255, 255, 255, 1)",
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 1 + Math.random() * 2,
              delay: Math.random() * 3,
              repeat: Infinity,
              repeatDelay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Lock, Brain, Globe } from "lucide-react";

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center space-y-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            className="inline-block px-6 py-3 rounded-full relative group"
            style={{
              background: "linear-gradient(145deg, hsl(var(--background)), hsl(var(--muted)/0.5))",
              boxShadow: `
                12px 12px 24px rgba(0,0,0,0.1),
                -12px -12px 24px rgba(255,255,255,0.1),
                inset 3px 3px 6px rgba(255,255,255,0.1),
                inset -3px -3px 6px rgba(0,0,0,0.1),
                0 0 20px rgba(239, 68, 68, 0.05)
              `,
              border: "1px solid rgba(255,255,255,0.1)"
            }}
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -2 }}
          >
            <span className="relative z-10 text-sm font-semibold text-foreground group-hover:text-red-500 transition-colors duration-300 flex items-center gap-2">
              <motion.div 
                className="w-2 h-2 bg-red-500 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity
                }}
              />
              About
            </span>
          </motion.div>
          
          <motion.h2 
            className="text-4xl md:text-5xl font-bold font-chakra text-foreground relative"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            About SentriOS
          </motion.h2>
          
          <motion.p 
            className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            SentriOS is not just another Web3 tool — it's a complete operating system for the decentralized era. Our mission: build a privacy-first, AI-ready ecosystem where individuals and autonomous agents can interact without fear of surveillance, censorship, or centralized control.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Real-Time Market Intel */}
          <motion.div 
            className="relative rounded-2xl p-8 space-y-6 text-center group cursor-pointer overflow-hidden"
            style={{
              background: "linear-gradient(145deg, hsl(var(--background)), hsl(var(--muted)/0.8))",
              boxShadow: `
                20px 20px 40px rgba(0,0,0,0.15),
                -20px -20px 40px rgba(255,255,255,0.1),
                inset 2px 2px 8px rgba(255,255,255,0.1),
                inset -2px -2px 8px rgba(0,0,0,0.1),
                0 0 30px rgba(239, 68, 68, 0.05)
              `,
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)"
            }}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              rotateY: 3,
              rotateX: 3,
              y: -5
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            data-testid="feature-market-intel"
          >
            {/* Animated light effect */}
            <motion.div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(135deg, transparent, rgba(239, 68, 68, 0.05), transparent)",
                filter: "blur(20px)"
              }}
            />
            {/* Inner glow */}
            <div 
              className="absolute inset-1 rounded-xl opacity-50"
              style={{
                background: "linear-gradient(145deg, transparent, rgba(255,255,255,0.05))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)"
              }}
            />
            <div className="relative w-16 h-16 mx-auto group-hover:scale-110 transition-transform duration-300">
              <div 
                className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(145deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2))",
                  boxShadow: `
                    8px 8px 16px rgba(0,0,0,0.1),
                    -8px -8px 16px rgba(255,255,255,0.1),
                    inset 4px 4px 8px rgba(239, 68, 68, 0.1),
                    inset -4px -4px 8px rgba(0,0,0,0.1)
                  `
                }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(145deg, #ef4444, #dc2626)",
                    boxShadow: "4px 4px 8px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.1)"
                  }}
                  animate={{
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Shield className="w-full h-full p-1 text-white drop-shadow-sm" />
                </motion.div>
              </div>
              {/* Floating particles */}
              <motion.div 
                className="absolute -top-1 -right-1 w-2 h-2 bg-red-400 rounded-full opacity-60"
                animate={{
                  y: [-5, -15, -5],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5
                }}
              />
              <motion.div 
                className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-red-500 rounded-full opacity-40"
                animate={{
                  y: [5, 15, 5],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1
                }}
              />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold font-chakra text-foreground group-hover:text-red-600 transition-colors duration-300">Secure Data Ownership</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your identity, data, and digital assets remain completely under your control with military-grade encryption.
              </p>
              <div className="pt-4">
                <motion.span 
                  className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "linear-gradient(145deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2))",
                    boxShadow: "inset 2px 2px 4px rgba(239, 68, 68, 0.1), inset -2px -2px 4px rgba(0,0,0,0.1)",
                    color: "#ef4444"
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  100% Privacy Control
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* AI-Guided Decision Making */}
          <motion.div 
            className="relative rounded-2xl p-8 space-y-6 text-center group cursor-pointer overflow-hidden"
            style={{
              background: "linear-gradient(145deg, hsl(var(--background)), hsl(var(--muted)/0.8))",
              boxShadow: `
                20px 20px 40px rgba(0,0,0,0.15),
                -20px -20px 40px rgba(255,255,255,0.1),
                inset 2px 2px 8px rgba(255,255,255,0.1),
                inset -2px -2px 8px rgba(0,0,0,0.1),
                0 0 30px rgba(239, 68, 68, 0.05)
              `,
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)"
            }}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              rotateY: 3,
              rotateX: 3,
              y: -5
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            data-testid="feature-ai-decisions"
          >
            {/* Animated light effect */}
            <motion.div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(135deg, transparent, rgba(239, 68, 68, 0.05), transparent)",
                filter: "blur(20px)"
              }}
            />
            {/* Inner glow */}
            <div 
              className="absolute inset-1 rounded-xl opacity-50"
              style={{
                background: "linear-gradient(145deg, transparent, rgba(255,255,255,0.05))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)"
              }}
            />
            <div className="relative w-16 h-16 mx-auto group-hover:scale-110 transition-transform duration-300">
              <div 
                className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(145deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2))",
                  boxShadow: `
                    8px 8px 16px rgba(0,0,0,0.1),
                    -8px -8px 16px rgba(255,255,255,0.1),
                    inset 4px 4px 8px rgba(239, 68, 68, 0.1),
                    inset -4px -4px 8px rgba(0,0,0,0.1)
                  `
                }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(145deg, #dc2626, #7f1d1d)",
                    boxShadow: "4px 4px 8px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.1)"
                  }}
                  animate={{
                    rotateZ: [0, 180, 360],
                    scale: [1, 0.9, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Lock className="w-full h-full p-1 text-white drop-shadow-sm" />
                </motion.div>
              </div>
              {/* Security pulse rings */}
              <motion.div 
                className="absolute inset-0 border-2 border-red-400/30 rounded-full"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 0.5
                }}
              />
              <motion.div 
                className="absolute inset-0 border border-red-500/20 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.2, 0, 0.2]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: 1
                }}
              />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold font-chakra text-foreground group-hover:text-red-600 transition-colors duration-300">Private Communication</h3>
              <p className="text-muted-foreground leading-relaxed">
                End-to-end encrypted messaging, emails, and file sharing that protects your privacy from surveillance.
              </p>
              <div className="pt-4">
                <motion.span 
                  className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1 rounded-full"
                  style={{
                    background: "linear-gradient(145deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2))",
                    boxShadow: "inset 2px 2px 4px rgba(239, 68, 68, 0.1), inset -2px -2px 4px rgba(0,0,0,0.1)",
                    color: "#ef4444"
                  }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  Zero Data Leaks
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* Customizable HUD Overlays */}
          <motion.div 
            className="relative rounded-2xl p-8 space-y-6 text-center group cursor-pointer overflow-hidden"
            style={{
              background: "linear-gradient(145deg, hsl(var(--background)), hsl(var(--muted)/0.8))",
              boxShadow: `
                20px 20px 40px rgba(0,0,0,0.15),
                -20px -20px 40px rgba(255,255,255,0.1),
                inset 2px 2px 8px rgba(255,255,255,0.1),
                inset -2px -2px 8px rgba(0,0,0,0.1),
                0 0 30px rgba(239, 68, 68, 0.05)
              `,
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)"
            }}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              rotateY: 3,
              rotateX: 3,
              y: -5
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            data-testid="feature-customizable-hud"
          >
            {/* Animated light effect */}
            <motion.div 
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(135deg, transparent, rgba(239, 68, 68, 0.05), transparent)",
                filter: "blur(20px)"
              }}
            />
            {/* Inner glow */}
            <div 
              className="absolute inset-1 rounded-xl opacity-50"
              style={{
                background: "linear-gradient(145deg, transparent, rgba(255,255,255,0.05))",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1)"
              }}
            />
            <div className="relative w-16 h-16 mx-auto group-hover:scale-110 transition-transform duration-300">
              <div 
                className="w-full h-full rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(145deg, rgba(239, 68, 68, 0.1), rgba(239, 68, 68, 0.2))",
                  boxShadow: `
                    8px 8px 16px rgba(0,0,0,0.1),
                    -8px -8px 16px rgba(255,255,255,0.1),
                    inset 4px 4px 8px rgba(239, 68, 68, 0.1),
                    inset -4px -4px 8px rgba(0,0,0,0.1)
                  `
                }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: "linear-gradient(145deg, #f97316, #ea580c)",
                    boxShadow: "4px 4px 8px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.1)"
                  }}
                  animate={{
                    rotateX: [0, 360],
                    rotateY: [0, 180],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Brain className="w-full h-full p-1 text-white drop-shadow-sm" />
                </motion.div>
              </div>
              {/* Neural network connections */}
              <motion.div 
                className="absolute top-2 right-2 w-1 h-6 bg-gradient-to-b from-orange-400 to-transparent opacity-60"
                animate={{
                  scaleY: [0, 1, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 0.2
                }}
              />
              <motion.div 
                className="absolute bottom-2 left-2 w-6 h-1 bg-gradient-to-r from-red-400 to-transparent opacity-60"
                animate={{
                  scaleX: [0, 1, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: 0.8
                }}
              />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-bold font-chakra text-foreground group-hover:text-red-600 transition-colors duration-300">AI-Native Integration</h3>
              <p className="text-muted-foreground leading-relaxed">
                Designed for both humans and intelligent agents to thrive within Web3 ecosystems seamlessly.
              </p>
              <div className="pt-4">
                <div className="flex items-center justify-center space-x-4">
                  <motion.div 
                    className="w-6 h-6 rounded-full"
                    style={{
                      background: "linear-gradient(145deg, #ef4444, #dc2626)",
                      boxShadow: "3px 3px 6px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.1)"
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0
                    }}
                  />
                  <motion.div 
                    className="w-2 h-0.5 bg-red-400 rounded-full"
                    animate={{
                      scaleX: [0, 1, 0],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 0.5
                    }}
                  />
                  <motion.div 
                    className="w-6 h-6 rounded-full"
                    style={{
                      background: "linear-gradient(145deg, #f97316, #ea580c)",
                      boxShadow: "3px 3px 6px rgba(0,0,0,0.2), -2px -2px 4px rgba(255,255,255,0.1)"
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: 1
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Tags */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          {[
            { text: "Military-Grade Encryption", color: "#ef4444" },
            { text: "Decentralized Architecture", color: "#dc2626" }, 
            { text: "AI Agent Ready", color: "#f97316" },
            { text: "Web2-Web3 Bridge", color: "#ea580c" },
            { text: "Privacy First", color: "#b91c1c" }
          ].map((tag, index) => (
            <motion.div
              key={tag.text}
              className="relative group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.5, delay: 0.9 + index * 0.1, type: "spring", stiffness: 400, damping: 25 }}
              whileHover={{ scale: 1.05, y: -3 }}
              data-testid={`tag-${tag.text.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <span
                className="relative z-10 block px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 group-hover:text-white"
                style={{
                  background: "linear-gradient(145deg, hsl(var(--background)), hsl(var(--muted)/0.6))",
                  boxShadow: `
                    8px 8px 16px rgba(0,0,0,0.1),
                    -8px -8px 16px rgba(255,255,255,0.1),
                    inset 2px 2px 4px rgba(255,255,255,0.1),
                    inset -2px -2px 4px rgba(0,0,0,0.1),
                    0 0 15px ${tag.color}20
                  `,
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: tag.color
                }}
              >
                {tag.text}
              </span>
              
              {/* Hover overlay effect */}
              <motion.div 
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(145deg, ${tag.color}, ${tag.color}dd)`,
                  boxShadow: `0 0 20px ${tag.color}40, inset 0 1px 0 rgba(255,255,255,0.2)`
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Floating particles on hover */}
              <motion.div 
                className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100"
                style={{ backgroundColor: tag.color }}
                animate={{
                  y: [-5, -15, -5],
                  opacity: [0, 1, 0]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              />
              
              {/* Subtle pulse ring */}
              <motion.div 
                className="absolute inset-0 rounded-full border opacity-0 group-hover:opacity-30"
                style={{ borderColor: tag.color }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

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
            className="inline-block neumorphic px-6 py-2 rounded-full"
            variants={itemVariants}
          >
            <span className="text-sm font-semibold text-muted-foreground">About</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold gradient-text font-chakra"
            variants={itemVariants}
          >
            About SentriOS
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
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
            className="neumorphic rounded-2xl p-8 neumorphic-hover space-y-6 text-center"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              rotateX: 5 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="feature-market-intel"
          >
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
              <motion.div 
                className="w-8 h-8 bg-red-500 rounded-lg"
                animate={{
                  rotateY: [0, 360],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Shield className="w-full h-full p-1 text-white" />
              </motion.div>
            </div>
            <h3 className="text-xl font-bold font-chakra">Secure Data Ownership</h3>
            <p className="text-muted-foreground">
              Your identity, data, and digital assets remain completely under your control with military-grade encryption.
            </p>
            <div className="pt-4">
              <span className="text-sm font-semibold text-primary">100% Privacy Control</span>
            </div>
          </motion.div>

          {/* AI-Guided Decision Making */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 neumorphic-hover space-y-6 text-center"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              rotateX: 5 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="feature-ai-decisions"
          >
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
              <motion.div 
                className="w-8 h-8 bg-red-500 rounded-lg"
                animate={{
                  rotateX: [0, 180, 360],
                  boxShadow: [
                    "0 4px 20px rgba(239, 68, 68, 0.3)",
                    "0 8px 30px rgba(239, 68, 68, 0.6)",
                    "0 4px 20px rgba(239, 68, 68, 0.3)"
                  ]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Lock className="w-full h-full p-1 text-white" />
              </motion.div>
            </div>
            <h3 className="text-xl font-bold font-chakra">Private Communication</h3>
            <p className="text-muted-foreground">
              End-to-end encrypted messaging, emails, and file sharing that protects your privacy from surveillance.
            </p>
            <div className="pt-4">
              <span className="text-sm font-semibold text-primary">Zero Data Leaks</span>
            </div>
          </motion.div>

          {/* Customizable HUD Overlays */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 neumorphic-hover space-y-6 text-center"
            variants={itemVariants}
            whileHover={{ 
              scale: 1.05,
              rotateY: 5,
              rotateX: 5 
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="feature-customizable-hud"
          >
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
              <motion.div 
                className="w-8 h-8 bg-red-500 rounded-lg"
                animate={{
                  rotateZ: [0, 360],
                  scale: [1, 1.2, 1],
                  rotateX: [0, 15, -15, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Brain className="w-full h-full p-1 text-white" />
              </motion.div>
            </div>
            <h3 className="text-xl font-bold font-chakra">AI-Native Integration</h3>
            <p className="text-muted-foreground">
              Designed for both humans and intelligent agents to thrive within Web3 ecosystems seamlessly.
            </p>
            <div className="pt-4">
              <div className="flex items-center justify-center space-x-4">
                <div className="w-6 h-6 bg-foreground rounded-full"></div>
                <div className="w-6 h-6 bg-foreground rounded-full"></div>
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
            "Military-Grade Encryption",
            "Decentralized Architecture", 
            "AI Agent Ready",
            "Web2-Web3 Bridge",
            "Privacy First"
          ].map((tag, index) => (
            <motion.span
              key={tag}
              className="neumorphic px-4 py-2 rounded-full text-sm font-medium"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: 0.9 + index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

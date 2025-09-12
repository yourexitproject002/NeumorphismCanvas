import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Zap, Settings } from "lucide-react";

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
            About Auralo
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Your real-time AI co-pilot for Web3. Track sentiment, spot new tokens, and get actionable trading intelligence - all in one live overlay.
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
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <div className="w-8 h-8 bg-primary rounded-lg animate-pulse-3d">
                <Brain className="w-full h-full p-1 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold font-chakra">Real-Time Market Intel</h3>
            <p className="text-muted-foreground">
              Get instant updates on sentiment shifts, whale moves, and token launches. Stay ahead of every trend with AI-curated alerts.
            </p>
            <div className="pt-4">
              <span className="text-sm font-semibold text-primary">+80% Analysis time</span>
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
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-black rounded-lg">
                <Zap className="w-full h-full p-1 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold font-chakra">AI-Guided Decision Making</h3>
            <p className="text-muted-foreground">
              Let AI filter noise and highlight high-impact signals so you can trade with context, not guesswork.
            </p>
            <div className="pt-4">
              <span className="text-sm font-semibold text-primary">-10% loss of time</span>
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
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto perspective-1000">
              <div className="w-8 h-8 bg-primary rounded-lg preserve-3d animate-rotate-3d">
                <Settings className="w-full h-full p-1 text-white" />
              </div>
            </div>
            <h3 className="text-xl font-bold font-chakra">Customizable HUD Overlays</h3>
            <p className="text-muted-foreground">
              Tailor your trading view with plugins, APIs, and workflows - your HUD evolves as markets change.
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
            "Personalized Layouts",
            "Smart Technical Analysis", 
            "New Token Radar",
            "Modular Plugin System",
            "Risk Management"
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

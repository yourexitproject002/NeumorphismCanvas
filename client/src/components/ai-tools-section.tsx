import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import ChatInterface from "@/components/chat-interface";
import { Zap, Brain, BarChart3, Puzzle } from "lucide-react";

export default function AIToolsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    <section className="py-20 bg-muted/30" ref={ref}>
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
            <span className="text-sm font-semibold text-muted-foreground">Powering Your Edge</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold gradient-text font-chakra"
            variants={itemVariants}
          >
            AI-Powered Tools to Keep You Ahead
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Leverage HUD capabilities that give you real-time market intelligence, actionable alerts, and execution-ready insights.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-start"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* One-Click Smart Execution */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="smart-execution-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-chakra">One-Click Smart Execution</h3>
            </div>
            <p className="text-muted-foreground">
              Turn insights into action instantly. Execute trades directly from HUD with AI-assisted order sizing, stop-loss placement, and gas optimization.
            </p>
            
            {/* Execution Interface Mockup */}
            <div className="neumorphic-inset rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Execute Trade</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Token:</span>
                  <span className="text-sm font-semibold">ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Amount:</span>
                  <span className="text-sm font-semibold">0.5 ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">AI Confidence:</span>
                  <span className="text-sm font-semibold text-green-500">85%</span>
                </div>
              </div>
              <Button 
                className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold"
                data-testid="execute-trade-button"
              >
                Execute with AI
              </Button>
            </div>
          </motion.div>

          {/* Ask AI Feature */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="ask-ai-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-chakra">Ask AI</h3>
            </div>
            <p className="text-muted-foreground">
              Get instant answers from your market co-pilot. Ask about tokens, trends, or risks. Auralo's HUD delivers real-time insights, charts, and actions in seconds.
            </p>

            {/* Chat Interface */}
            <ChatInterface />
          </motion.div>

          {/* Technical Analysis AI */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="technical-analysis-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-chakra">Technical Analysis AI</h3>
            </div>
            <p className="text-muted-foreground">
              Turn complex charts into clear trading decisions. Auralo HUD scans patterns, indicators, and order flow in real time, giving you AI-powered buy, sell, or watch signals.
            </p>

            {/* Analysis Display */}
            <div className="neumorphic-inset rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">ETH/USD Analysis</span>
                <span className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded-full">BULLISH</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Trend:</span>
                  <span className="text-sm font-semibold text-green-500">Strong Uptrend</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Support:</span>
                  <span className="text-sm font-semibold">$3,950</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Resistance:</span>
                  <span className="text-sm font-semibold">$4,200</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Confidence:</span>
                  <span className="text-sm font-semibold">92%</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Adaptive Plugin Layer */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="adaptive-plugins-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Puzzle className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-chakra">Adaptive Plugin Layer</h3>
            </div>
            <p className="text-muted-foreground">
              Easily add new data feeds, DeFi protocols, or analysis tools to your HUD without coding. Keep your trading stack evolving with the market.
            </p>

            {/* Plugin Icons */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: "Charts", color: "bg-primary" },
                { name: "DeFi", color: "bg-green-500" },
                { name: "News", color: "bg-blue-500" },
                { name: "Analytics", color: "bg-purple-500" }
              ].map((plugin, index) => (
                <motion.div
                  key={plugin.name}
                  className="neumorphic-inset rounded-xl p-4 text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  data-testid={`adaptive-plugin-${plugin.name.toLowerCase()}`}
                >
                  <div className={`w-8 h-8 ${plugin.color} rounded-lg mx-auto mb-2`}></div>
                  <span className="text-xs font-semibold">{plugin.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                className="bg-primary text-primary-foreground px-8 py-4 rounded-lg neumorphic-hover font-semibold"
                data-testid="ai-tools-early-access"
              >
                Early Access
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline"
                className="neumorphic px-8 py-4 rounded-lg font-semibold hover:bg-muted transition-colors"
                data-testid="ai-tools-documents"
              >
                Documents
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

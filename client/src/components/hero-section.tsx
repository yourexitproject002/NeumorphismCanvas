import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TrendingUp, Activity, Zap } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="pt-24 pb-16 min-h-screen flex items-center">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              <motion.h1 
                className="text-4xl md:text-6xl font-bold leading-tight font-chakra"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Auralo is an <span className="gradient-text">AI-powered HUD</span> for Web3 that delivers<br/>
                <span className="text-muted-foreground">real-time market sentiment, token launches, smart alerts, and AI insights -</span> 
                <span className="gradient-text">all in one seamless view.</span><br/>
                <span className="gradient-text">Stay ahead</span> <span className="text-muted-foreground">of every move without switching tabs.</span>
              </motion.h1>
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-lg neumorphic-hover font-semibold text-lg"
                  data-testid="hero-cta-early-access"
                >
                  Get Early Access
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline"
                  className="neumorphic px-8 py-4 rounded-lg font-semibold text-lg hover:bg-muted transition-colors"
                  data-testid="hero-cta-docs"
                >
                  View Documentation
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {/* 3D Dashboard Mockup */}
            <motion.div 
              className="neumorphic rounded-2xl p-6 neumorphic-hover perspective-1000"
              whileHover={{ rotateY: 5, rotateX: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Modern dashboard with multiple panels showing crypto data */}
              <div className="aspect-video bg-black rounded-xl overflow-hidden relative" data-testid="dashboard-mockup">
                <div className="absolute inset-4 grid grid-cols-3 gap-4">
                  {/* Left Panel - Portfolio */}
                  <motion.div 
                    className="bg-gray-900 rounded-lg p-4 space-y-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-green-400 text-xs font-semibold">PORTFOLIO</span>
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-white text-xs">ETH</span>
                        <span className="text-green-400 text-xs">+5.2%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white text-xs">BTC</span>
                        <span className="text-red-400 text-xs">-2.1%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white text-xs">SOL</span>
                        <span className="text-green-400 text-xs">+8.7%</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Center Panel - Market Alerts */}
                  <motion.div 
                    className="bg-gray-900 rounded-lg p-4 space-y-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.0 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-blue-400 text-xs font-semibold">MARKET ALERTS</span>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="bg-red-500/20 border border-red-500/30 rounded p-2">
                        <span className="text-red-400 text-xs">Whale Alert: Large BTC Movement</span>
                      </div>
                      <div className="bg-green-500/20 border border-green-500/30 rounded p-2">
                        <span className="text-green-400 text-xs">New Token Launch Detected</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Panel - Technical Analysis */}
                  <motion.div 
                    className="bg-gray-900 rounded-lg p-4 space-y-3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-purple-400 text-xs font-semibold">TECHNICAL ANALYSIS</span>
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    </div>
                    {/* Mini Chart */}
                    <div className="h-12 bg-gray-800 rounded relative overflow-hidden">
                      <svg viewBox="0 0 100 40" className="w-full h-full">
                        <motion.polyline 
                          points="0,35 20,25 40,30 60,15 80,20 100,10" 
                          fill="none" 
                          stroke="#f25446" 
                          strokeWidth="2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2, delay: 1.4 }}
                        />
                      </svg>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Floating Elements */}
            <motion.div 
              className="absolute -top-4 -right-4 w-16 h-16 bg-primary rounded-full neumorphic flex items-center justify-center"
              animate={{ 
                y: [0, -10, 0],
                rotateX: [0, 5, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="text-white font-bold">03</span>
            </motion.div>

            {/* Additional floating indicators */}
            <motion.div 
              className="absolute -bottom-4 -left-4 w-12 h-12 bg-green-500 rounded-lg neumorphic flex items-center justify-center"
              animate={{ 
                y: [0, -15, 0],
                rotateY: [0, 10, 0]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <TrendingUp className="text-white" size={20} />
            </motion.div>

            <motion.div 
              className="absolute top-1/2 -left-8 w-10 h-10 bg-blue-500 rounded-full neumorphic flex items-center justify-center"
              animate={{ 
                x: [0, -10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 2
              }}
            >
              <Activity className="text-white" size={16} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

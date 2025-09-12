import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Radar, Activity, CheckCircle } from "lucide-react";

export default function FeaturesSection() {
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
    <section id="features" className="py-20" ref={ref}>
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
            <span className="text-sm font-semibold text-muted-foreground">FEATURES</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold font-chakra"
            variants={itemVariants}
          >
            <span className="gradient-text">One HUD. Total Market Awareness.</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Explore the features that let you track, analyze, and act on Web3 markets in real time | all from one AI-powered overlay.
          </motion.p>
        </motion.div>

        {/* First Feature Row */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-center mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            className="space-y-6"
            variants={itemVariants}
          >
            <h3 className="text-3xl font-bold font-chakra">Real-Time Market Intelligence</h3>
            <p className="text-lg text-muted-foreground">
              See market sentiment, whale movements, and new token launches the second they happen, with AI curating the noise into clear, actionable insights.
            </p>
            {/* Features List */}
            <div className="space-y-4">
              {[
                "Sentiment Analysis Dashboard",
                "Whale Movement Tracking", 
                "Token Launch Detection"
              ].map((feature, index) => (
                <motion.div 
                  key={feature}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  data-testid={`feature-${feature.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="relative"
            variants={itemVariants}
          >
            {/* Modern computer setup displaying Auralo interface */}
            <motion.div 
              className="neumorphic rounded-2xl overflow-hidden neumorphic-hover"
              whileHover={{ rotateY: 5, rotateX: 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              data-testid="intelligence-dashboard"
            >
              {/* Sleek modern monitor with thin bezels showing trading interface */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 p-8">
                <div className="bg-black rounded-lg h-full p-4 relative overflow-hidden">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <span className="text-white text-xs font-semibold">AURALO INTELLIGENCE</span>
                  </div>
                  
                  {/* Market Data Grid */}
                  <div className="grid grid-cols-2 gap-4 h-full">
                    <div className="space-y-2">
                      <motion.div 
                        className="bg-gray-800 rounded p-2"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                      >
                        <div className="text-green-400 text-xs font-semibold mb-1">TRENDING</div>
                        <div className="text-white text-xs">ETH: Bullish sentiment +15%</div>
                      </motion.div>
                      <motion.div 
                        className="bg-gray-800 rounded p-2"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                      >
                        <div className="text-yellow-400 text-xs font-semibold mb-1">ALERTS</div>
                        <div className="text-white text-xs">New DeFi launch detected</div>
                      </motion.div>
                    </div>
                    <motion.div 
                      className="bg-gray-800 rounded p-2"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 }}
                    >
                      <div className="text-blue-400 text-xs font-semibold mb-1">TECHNICAL</div>
                      <div className="h-16 relative">
                        <svg viewBox="0 0 100 60" className="w-full h-full">
                          <motion.polyline 
                            points="0,50 25,40 50,45 75,25 100,20" 
                            fill="none" 
                            stroke="#f25446" 
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                            transition={{ duration: 2, delay: 1.4 }}
                          />
                        </svg>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Second Feature Row */}
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div 
            className="order-2 lg:order-1 relative"
            variants={itemVariants}
          >
            <motion.div 
              className="neumorphic rounded-2xl p-8 neumorphic-hover"
              whileHover={{ rotateY: -5, rotateX: 2 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              data-testid="modular-plugins"
            >
              <h4 className="text-lg font-bold mb-4 font-chakra">Modular HUD Plugins</h4>
              <p className="text-muted-foreground mb-6">
                Add and arrange tools that matter to you, from DeFi scanners to on-chain alerts, for a fully personalized trading view.
              </p>
              
              {/* Plugin Grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "DeFi Scanner", color: "bg-primary", icon: <Radar size={16} /> },
                  { name: "Price Alerts", color: "bg-blue-500", icon: <TrendingUp size={16} /> },
                  { name: "Social Feed", color: "bg-green-500", icon: <Activity size={16} /> },
                  { name: "AI Insights", color: "bg-purple-500", icon: <CheckCircle size={16} /> },
                  { name: "News Feed", color: "bg-yellow-500", icon: <Activity size={16} /> },
                  { name: "Risk Monitor", color: "bg-red-500", icon: <TrendingUp size={16} /> }
                ].map((plugin, index) => (
                  <motion.div
                    key={plugin.name}
                    className="neumorphic-inset rounded-lg p-4 text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                    transition={{ duration: 0.4, delay: 1.0 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                    data-testid={`plugin-${plugin.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className={`w-8 h-8 ${plugin.color} rounded-lg mx-auto mb-2 flex items-center justify-center text-white`}>
                      {plugin.icon}
                    </div>
                    <span className="text-xs font-semibold">{plugin.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="order-1 lg:order-2 space-y-6"
            variants={itemVariants}
          >
            <h3 className="text-3xl font-bold font-chakra">Modular HUD Plugins</h3>
            <p className="text-lg text-muted-foreground">
              Add and arrange tools that matter to you, from DeFi scanners to on-chain alerts, for a fully personalized trading view.
            </p>
            <div className="space-y-4">
              {[
                "Drag-and-drop customization",
                "Real-time data integration",
                "Third-party API support"
              ].map((feature, index) => (
                <motion.div 
                  key={feature}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  data-testid={`plugin-feature-${feature.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-white" />
                  </div>
                  <span className="font-medium">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

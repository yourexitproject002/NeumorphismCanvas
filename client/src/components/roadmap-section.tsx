import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle, Clock, Target } from "lucide-react";

export default function RoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.3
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

  const roadmapItems = [
    {
      quarter: "Q3 2025",
      title: "Foundation & Core Features", 
      description: "Launch of basic HUD overlay with real-time market data, sentiment analysis, and customizable layout system.",
      features: [
        "Real-time data feeds",
        "Sentiment tracking", 
        "Basic AI insights"
      ],
      status: "completed",
      position: "left"
    },
    {
      quarter: "Q4 2025",
      title: "Smart Execution & Plugin Store",
      description: "Integration of AI-assisted trade execution directly from the HUD. Launch of the Auralo Plugin Store, enabling third-party tools and custom AI modules for traders.",
      progress: 20,
      plugins: 10,
      status: "in-progress",
      position: "right"
    },
    {
      quarter: "Q1 2026", 
      title: "Advanced AI & Cross-Chain",
      description: "Enhanced AI copilot with predictive analytics, cross-chain support for multi-ecosystem trading, and advanced risk management tools.",
      features: [
        "Predictive AI models",
        "Cross-chain integration",
        "Advanced risk tools"
      ],
      status: "planned",
      position: "left"
    }
  ];

  return (
    <section id="roadmap" className="py-20" ref={ref}>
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
            <span className="text-sm font-semibold text-muted-foreground">Roadmap</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold gradient-text font-chakra"
            variants={itemVariants}
          >
            Development Timeline
          </motion.h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Central Line */}
          <motion.div 
            className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-muted-foreground"
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{ transformOrigin: "top" }}
          />

          {/* Timeline Items */}
          <motion.div 
            className="space-y-16"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {roadmapItems.map((item, index) => (
              <motion.div 
                key={item.quarter}
                className="relative"
                variants={itemVariants}
                data-testid={`roadmap-${item.quarter.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Timeline Dot */}
                <motion.div 
                  className="flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
                >
                  <div className={`absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full border-4 border-background z-10 flex items-center justify-center ${
                    item.status === 'completed' ? 'bg-primary' :
                    item.status === 'in-progress' ? 'bg-primary' : 'bg-muted-foreground'
                  }`}>
                    {item.status === 'completed' ? (
                      <CheckCircle className="w-3 h-3 text-white" />
                    ) : item.status === 'in-progress' ? (
                      <Target className="w-3 h-3 text-white" />
                    ) : (
                      <Clock className="w-3 h-3 text-white" />
                    )}
                  </div>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  {item.position === 'left' ? (
                    <>
                      {/* Content Left */}
                      <motion.div 
                        className="lg:text-right space-y-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      >
                        <div className="inline-block neumorphic px-4 py-1 rounded-full">
                          <span className="text-sm font-semibold text-muted-foreground">{item.quarter}</span>
                        </div>
                        <h3 className="text-xl font-bold font-chakra">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                        {item.features && (
                          <div className="space-y-2">
                            {item.features.map((feature, featureIndex) => (
                              <motion.div 
                                key={feature}
                                className="flex items-center space-x-2 lg:justify-end"
                                initial={{ opacity: 0, x: item.position === 'left' ? 20 : -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: item.position === 'left' ? 20 : -20 }}
                                transition={{ duration: 0.4, delay: 1.2 + index * 0.2 + featureIndex * 0.1 }}
                              >
                                <span className="text-sm">
                                  {item.status === 'completed' ? '✓' : item.status === 'in-progress' ? '⏳' : '⏳'} {feature}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                      <div className="hidden lg:block"></div>
                    </>
                  ) : (
                    <>
                      <div className="hidden lg:block"></div>
                      {/* Content Right */}
                      <motion.div 
                        className="space-y-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      >
                        <div className="inline-block neumorphic px-4 py-1 rounded-full">
                          <span className="text-sm font-semibold text-muted-foreground">{item.quarter}</span>
                        </div>
                        <h3 className="text-xl font-bold font-chakra">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                        
                        {/* Progress Card for Q4 2025 */}
                        {item.progress && (
                          <motion.div 
                            className="neumorphic rounded-xl p-6 space-y-4"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.6, delay: 1.0 + index * 0.2 }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold">Q4 2025 Smart Execution & Plugin Store</span>
                              <span className="text-sm font-semibold">02</span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              Integration of AI-assisted trade execution directly from the HUD. Launch of the Auralo Plugin Store, enabling third-party tools and custom AI modules for traders.
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="text-center">
                                <motion.div 
                                  className="text-2xl font-bold"
                                  initial={{ scale: 0 }}
                                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                                  transition={{ duration: 0.5, delay: 1.4 + index * 0.2 }}
                                >
                                  {item.progress}%
                                </motion.div>
                                <div className="text-sm text-muted-foreground">Progress</div>
                              </div>
                              <div className="text-center">
                                <motion.div 
                                  className="text-2xl font-bold"
                                  initial={{ scale: 0 }}
                                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                                  transition={{ duration: 0.5, delay: 1.6 + index * 0.2 }}
                                >
                                  {item.plugins}
                                </motion.div>
                                <div className="text-sm text-muted-foreground">Plug Ins</div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {item.features && (
                          <div className="space-y-2">
                            {item.features.map((feature, featureIndex) => (
                              <motion.div 
                                key={feature}
                                className="flex items-center space-x-2"
                                initial={{ opacity: 0, x: -20 }}
                                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, delay: 1.2 + index * 0.2 + featureIndex * 0.1 }}
                              >
                                <span className="text-sm text-muted-foreground">
                                  {item.status === 'completed' ? '✓' : '⏳'} {feature}
                                </span>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    </>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

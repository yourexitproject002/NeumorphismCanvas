import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Shield, Key, Eye, Archive, Wifi, Users, Globe, Zap } from "lucide-react";

export default function RoadmapSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1, margin: "0px 0px -100px 0px" });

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
      id: "01",
      quarter: "Q3 2025",
      title: "Core Foundation & Identity",
      description: "Launch of core SentriOS modules including SentriVault, SentriKey, and SentriAuth. Foundation for decentralized identity management with military-grade encryption.",
      progress: 95,
      modules: 4,
      status: "completed",
      icon: Shield,
      mockupType: "vault"
    },
    {
      id: "02",
      quarter: "Q4 2025",
      title: "Privacy Ecosystem & VPN",
      description: "Integration of SentriVPN and privacy dashboard. Launch of the SentriOS Plugin Store, enabling third-party privacy tools and AI agent integrations.",
      progress: 78,
      modules: 7,
      status: "in-progress",
      icon: Wifi,
      mockupType: "vpn"
    },
    {
      id: "03",
      quarter: "Q1 2026",
      title: "AI-Native Integration",
      description: "Advanced AI agent support with autonomous privacy management. SentriCloud launch for decentralized storage and cross-platform synchronization.",
      progress: 25,
      modules: 5,
      status: "in-progress",
      icon: Eye,
      mockupType: "ai"
    },
    {
      id: "04",
      quarter: "Q2 2026",
      title: "Web3 & Blockchain Layer",
      description: "Full Web3 integration with blockchain-based identity verification, zero-knowledge protocols, and decentralized governance for privacy autonomy.",
      progress: 0,
      modules: 8,
      status: "planned",
      icon: Globe,
      mockupType: "blockchain"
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
SentriOS <span className="gradient-text">Development Roadmap</span>
          </motion.h2>
        </motion.div>

        {/* Modern Roadmap Cards */}
        <motion.div 
          className="space-y-8 lg:space-y-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Timeline Header */}
          <motion.div 
            className="flex flex-wrap justify-center gap-4 mb-12"
            variants={itemVariants}
          >
            {roadmapItems.map((item, index) => (
              <motion.div
                key={item.quarter}
                className="relative"
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className={`px-4 py-2 rounded-full text-sm font-semibold border-2 transition-all duration-300 ${
                  item.status === 'completed' ? 'bg-red-500/20 border-red-500 text-red-500' :
                  item.status === 'in-progress' ? 'bg-red-400/20 border-red-400 text-red-400' :
                  'bg-gray-500/20 border-gray-500 text-gray-500'
                }`}>
                  {item.quarter}
                </div>
                {/* Progress Indicator */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                  <div className={`w-2 h-2 rounded-full ${
                    item.status === 'completed' ? 'bg-red-500' :
                    item.status === 'in-progress' ? 'bg-red-400 animate-pulse' :
                    'bg-gray-400'
                  }`} />
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Roadmap Items */}
          {roadmapItems.map((item, index) => (
            <motion.div 
              key={item.id}
              className="relative"
              variants={itemVariants}
              data-testid={`roadmap-${item.quarter.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <motion.div 
                className="neumorphic rounded-3xl overflow-hidden"
                whileHover={{ 
                  scale: 1.01
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              >
                <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[320px] md:min-h-[400px]">
                  {/* Device Mockup */}
                  <motion.div 
                    className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8 lg:p-12 h-full flex items-center justify-center order-2 lg:order-1"
                    initial={{ opacity: 0, x: -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                    transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                  >
                    {/* Simplified Mobile-Friendly Particles */}
                    <div className="hidden md:block">
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-red-400/40 rounded-full"
                          style={{
                            left: `${30 + Math.random() * 40}%`,
                            top: `${30 + Math.random() * 40}%`,
                          }}
                          animate={{
                            y: [-4, 4, -4],
                            opacity: [0.3, 0.6, 0.3]
                          }}
                          transition={{
                            duration: 2 + i * 0.3,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>

                    {/* Laptop/Device Mockup */}
                    <motion.div 
                      className="relative transform rotate-6 md:rotate-12 hover:rotate-3 md:hover:rotate-6 transition-transform duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      {/* Mobile-Optimized Device Mockup */}
                      <div className="w-56 md:w-64 lg:w-80 h-32 md:h-40 lg:h-48 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl shadow-2xl">
                        {/* Screen */}
                        <div className="w-full h-full bg-black rounded-lg p-4 relative overflow-hidden">
                          {/* Screen Header */}
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex space-x-2">
                              <div className="w-2 h-2 bg-red-400 rounded-full" />
                              <div className="w-2 h-2 bg-yellow-400 rounded-full" />
                              <div className="w-2 h-2 bg-green-400 rounded-full" />
                            </div>
                            <div className="text-red-400 text-xs font-bold font-mono">SENTRIOS</div>
                          </div>

                          {/* Dynamic Content Based on Mockup Type */}
                          {item.mockupType === 'vault' && (
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Archive className="w-3 h-3 text-red-400" />
                                <div className="text-white text-xs font-mono">SentriVault</div>
                              </div>
                              <div className="grid grid-cols-3 gap-1">
                                {[...Array(6)].map((_, i) => (
                                  <div key={i} className="h-6 bg-red-500/20 rounded border border-red-500/30" />
                                ))}
                              </div>
                              <div className="text-green-400 text-xs font-mono">Secured: {item.modules} Assets</div>
                            </div>
                          )}

                          {item.mockupType === 'vpn' && (
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Wifi className="w-3 h-3 text-red-400" />
                                <div className="text-white text-xs font-mono">SentriVPN</div>
                              </div>
                              <div className="flex justify-between items-center">
                                <div className="text-green-400 text-xs">● Connected</div>
                                <div className="text-red-400 text-xs">{item.progress}% Ready</div>
                              </div>
                              <div className="space-y-1">
                                <div className="h-1 bg-red-500/30 rounded">
                                  <motion.div 
                                    className="h-full bg-red-500 rounded"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${item.progress}%` }}
                                    transition={{ duration: 2, delay: 1 + index * 0.2 }}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {item.mockupType === 'ai' && (
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Eye className="w-3 h-3 text-red-400" />
                                <div className="text-white text-xs font-mono">AI Monitor</div>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="text-green-400">Agents: {item.modules}</div>
                                <div className="text-blue-400">Active: {Math.floor(item.progress/20)}</div>
                              </div>
                              <div className="flex space-x-1">
                                {[...Array(4)].map((_, i) => (
                                  <motion.div
                                    key={i}
                                    className="w-2 h-8 bg-red-500/30 rounded"
                                    animate={{ height: [8, 16, 8] }}
                                    transition={{
                                      duration: 1.5,
                                      repeat: Infinity,
                                      delay: i * 0.2
                                    }}
                                  />
                                ))}
                              </div>
                            </div>
                          )}

                          {item.mockupType === 'blockchain' && (
                            <div className="space-y-2">
                              <div className="flex items-center space-x-2">
                                <Globe className="w-3 h-3 text-red-400" />
                                <div className="text-white text-xs font-mono">Web3 Layer</div>
                              </div>
                              <div className="grid grid-cols-4 gap-1">
                                {[...Array(8)].map((_, i) => (
                                  <motion.div 
                                    key={i}
                                    className="h-3 bg-red-500/20 rounded border border-red-500/30"
                                    animate={{ opacity: [0.3, 1, 0.3] }}
                                    transition={{
                                      duration: 2,
                                      repeat: Infinity,
                                      delay: i * 0.3
                                    }}
                                  />
                                ))}
                              </div>
                              <div className="text-yellow-400 text-xs font-mono">Initializing...</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Content */}
                  <motion.div 
                    className="p-8 lg:p-12 space-y-6 order-1 lg:order-2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                    transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                  >
                    {/* Item Number */}
                    <motion.div 
                      className="inline-flex items-center space-x-3"
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                        <motion.div
                          animate={{
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <item.icon className="w-6 h-6 text-red-500" />
                        </motion.div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-red-500 font-mono">{item.id}</div>
                        <div className="text-sm font-semibold text-muted-foreground">{item.quarter}</div>
                      </div>
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-2xl md:text-3xl font-bold font-chakra leading-tight">
                      {item.title}
                    </h3>

                    {/* Description */}
                    <p className="text-muted-foreground text-lg leading-relaxed">
                      {item.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-6 pt-4">
                      <motion.div 
                        className="text-center p-4 neumorphic-inset rounded-xl"
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div 
                          className="text-3xl font-bold text-red-500 font-mono"
                          initial={{ scale: 0 }}
                          animate={isInView ? { scale: 1 } : { scale: 0 }}
                          transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                        >
                          {item.progress}%
                        </motion.div>
                        <div className="text-sm text-muted-foreground font-semibold">Progress</div>
                        {/* Progress Bar */}
                        <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full"
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${item.progress}%` } : { width: 0 }}
                            transition={{ duration: 1.5, delay: 1.0 + index * 0.1 }}
                          />
                        </div>
                      </motion.div>

                      <motion.div 
                        className="text-center p-4 neumorphic-inset rounded-xl"
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div 
                          className="text-3xl font-bold text-red-500 font-mono"
                          initial={{ scale: 0 }}
                          animate={isInView ? { scale: 1 } : { scale: 0 }}
                          transition={{ duration: 0.5, delay: 1.0 + index * 0.1 }}
                        >
                          {item.modules}
                        </motion.div>
                        <div className="text-sm text-muted-foreground font-semibold">Modules</div>
                        {/* Module Indicators */}
                        <div className="mt-2 flex justify-center space-x-1">
                          {[...Array(item.modules)].map((_, i) => (
                            <motion.div
                              key={i}
                              className="w-2 h-2 bg-red-500 rounded-full"
                              initial={{ scale: 0 }}
                              animate={isInView ? { scale: 1 } : { scale: 0 }}
                              transition={{ duration: 0.3, delay: 1.2 + index * 0.1 + i * 0.05 }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Status Badge */}
                    <motion.div 
                      className="inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold"
                      style={{
                        backgroundColor: item.status === 'completed' ? 'rgba(239, 68, 68, 0.1)' :
                                        item.status === 'in-progress' ? 'rgba(251, 146, 60, 0.1)' :
                                        'rgba(156, 163, 175, 0.1)',
                        color: item.status === 'completed' ? 'rgb(239, 68, 68)' :
                               item.status === 'in-progress' ? 'rgb(251, 146, 60)' :
                               'rgb(156, 163, 175)'
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'completed' ? 'bg-red-500' :
                        item.status === 'in-progress' ? 'bg-orange-400 animate-pulse' :
                        'bg-gray-400'
                      }`} />
                      <span className="capitalize">
                        {item.status === 'in-progress' ? 'In Progress' : item.status}
                      </span>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Cloud, Key, Shield, CheckCircle, CreditCard, Lock, Database, Eye, Target, Cpu, Zap, Server, Globe, Wifi, AlertTriangle } from "lucide-react";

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
            Core <span className="text-red-500">Security Modules</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Discover the powerful modules that make SentriOS your ultimate privacy and security OS for Web3 and AI agents.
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
            <h3 className="text-3xl font-bold font-chakra">Privacy & Security Modules</h3>
            <p className="text-lg text-muted-foreground">
              Comprehensive suite of privacy-first tools designed for Web3 and AI agents, ensuring your data, communications, and digital assets remain secure.
            </p>
            {/* Features List */}
            <div className="space-y-4">
              {[
                { text: "End-to-End Encryption", icon: Lock },
                { text: "Decentralized Storage", icon: Database }, 
                { text: "Zero-Knowledge Architecture", icon: Eye }
              ].map((feature, index) => (
                <motion.div 
                  key={feature.text}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  data-testid={`feature-${feature.text.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <motion.div 
                    className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 3 + index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <feature.icon className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="font-medium">{feature.text}</span>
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
              data-testid="security-dashboard"
            >
              {/* Sleek modern monitor with thin bezels showing security interface */}
              <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 p-8">
                <div className="bg-black rounded-lg h-full p-4 relative overflow-hidden">
                  {/* Dashboard Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <span className="text-red-400 text-xs font-semibold">SENTRIOS MODULES</span>
                  </div>
                  
                  {/* Advanced 3D Privacy Modules with Particle Effects */}
                  <div className="grid grid-cols-2 gap-4 h-full relative overflow-hidden">
                    {/* Floating Privacy Particles */}
                    {[...Array(8)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-red-400/60 rounded-full"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                          y: [-10, 10, -10],
                          x: [-5, 5, -5],
                          opacity: [0.3, 0.8, 0.3],
                          scale: [0.8, 1.2, 0.8],
                        }}
                        transition={{
                          duration: 3 + Math.random() * 2,
                          repeat: Infinity,
                          delay: Math.random() * 2,
                        }}
                      />
                    ))}
                    
                    <div className="space-y-2">
                      <motion.div 
                        className="bg-gradient-to-br from-red-900/30 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 relative"
                        initial={{ scale: 0.8, opacity: 0, rotateY: -45 }}
                        animate={isInView ? { scale: 1, opacity: 1, rotateY: 0 } : { scale: 0.8, opacity: 0, rotateY: -45 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        whileHover={{ scale: 1.05, rotateY: 5 }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <motion.div
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                          >
                            <Shield className="w-4 h-4 text-red-400" />
                          </motion.div>
                          <div className="text-red-400 text-xs font-semibold">SENTRIVAULT</div>
                        </div>
                        <div className="text-white text-xs">Zero-knowledge asset protection</div>
                      </motion.div>
                      
                      <motion.div 
                        className="bg-gradient-to-br from-red-900/30 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 relative"
                        initial={{ scale: 0.8, opacity: 0, rotateY: 45 }}
                        animate={isInView ? { scale: 1, opacity: 1, rotateY: 0 } : { scale: 0.8, opacity: 0, rotateY: 45 }}
                        transition={{ duration: 0.8, delay: 1.0 }}
                        whileHover={{ scale: 1.05, rotateY: -5 }}
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Wifi className="w-4 h-4 text-red-400" />
                          </motion.div>
                          <div className="text-red-400 text-xs font-semibold">SENTRIVPN</div>
                        </div>
                        <div className="text-white text-xs">Decentralized anonymity layer</div>
                      </motion.div>
                    </div>
                    
                    <motion.div 
                      className="bg-gradient-to-br from-red-900/30 to-red-800/20 backdrop-blur-sm border border-red-500/30 rounded-lg p-3 relative overflow-hidden"
                      initial={{ scale: 0.8, opacity: 0, rotateX: 45 }}
                      animate={isInView ? { scale: 1, opacity: 1, rotateX: 0 } : { scale: 0.8, opacity: 0, rotateX: 45 }}
                      transition={{ duration: 0.8, delay: 1.2 }}
                      whileHover={{ scale: 1.05, rotateX: -5 }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <motion.div
                          animate={{ rotateY: [0, 180, 360] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Eye className="w-4 h-4 text-red-400" />
                        </motion.div>
                        <div className="text-red-400 text-xs font-semibold">PRIVACY MONITOR</div>
                      </div>
                      <div className="h-16 relative">
                        {/* 3D Privacy Network Visualization */}
                        <svg viewBox="0 0 100 60" className="w-full h-full">
                          <defs>
                            <filter id="glow">
                              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                              <feMerge> 
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                          </defs>
                          <motion.polyline 
                            points="0,50 25,30 50,35 75,15 100,10" 
                            fill="none" 
                            stroke="#ef4444" 
                            strokeWidth="2"
                            filter="url(#glow)"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
                            transition={{ duration: 2, delay: 1.4 }}
                          />
                          {/* Animated dots along the path */}
                          {[0, 25, 50, 75, 100].map((x, i) => (
                            <motion.circle
                              key={i}
                              cx={x}
                              cy={50 - (x * 0.4)}
                              r="2"
                              fill="#ef4444"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={isInView ? { scale: [0, 1.5, 1], opacity: [0, 1, 0.8] } : { scale: 0, opacity: 0 }}
                              transition={{ duration: 0.8, delay: 1.6 + i * 0.2, repeat: Infinity, repeatDelay: 2 }}
                            />
                          ))}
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
              <h4 className="text-lg font-bold mb-4 font-chakra">SentriOS Core Modules</h4>
              <p className="text-muted-foreground mb-6">
                Comprehensive suite of privacy and security tools designed for Web3 and AI agents to protect your digital life.
              </p>
              
              {/* Plugin Grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "SentriMail", color: "bg-red-500", icon: <Mail size={16} /> },
                  { name: "SentriCloud", color: "bg-red-400", icon: <Cloud size={16} /> },
                  { name: "SentriKey", color: "bg-red-600", icon: <Key size={16} /> },
                  { name: "SentriVPN", color: "bg-red-500", icon: <Shield size={16} /> },
                  { name: "SentriAuth", color: "bg-red-400", icon: <CheckCircle size={16} /> },
                  { name: "SentriPay", color: "bg-red-600", icon: <CreditCard size={16} /> }
                ].map((plugin, index) => (
                  <motion.div
                    key={plugin.name}
                    className="neumorphic-inset rounded-lg p-4 text-center relative overflow-hidden"
                    initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                    animate={isInView ? { scale: 1, opacity: 1, rotateY: 0 } : { scale: 0.8, opacity: 0, rotateY: -90 }}
                    transition={{ duration: 0.6, delay: 1.0 + index * 0.15 }}
                    whileHover={{ scale: 1.1, rotateY: 5, rotateX: 5 }}
                    data-testid={`plugin-${plugin.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {/* Particle Effects */}
                    <motion.div
                      className="absolute top-0 left-0 w-full h-full pointer-events-none"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                    >
                      {[...Array(3)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-red-300/50 rounded-full"
                          style={{
                            left: `${20 + i * 30}%`,
                            top: `${20 + i * 20}%`,
                          }}
                          animate={{
                            y: [-5, 5, -5],
                            opacity: [0.3, 0.8, 0.3],
                          }}
                          transition={{
                            duration: 1.5 + i * 0.5,
                            repeat: Infinity,
                            delay: i * 0.3,
                          }}
                        />
                      ))}
                    </motion.div>
                    
                    <motion.div 
                      className={`w-8 h-8 ${plugin.color} rounded-lg mx-auto mb-2 flex items-center justify-center text-white shadow-lg`}
                      animate={{
                        boxShadow: [
                          "0 4px 20px rgba(239, 68, 68, 0.3)",
                          "0 8px 30px rgba(239, 68, 68, 0.5)", 
                          "0 4px 20px rgba(239, 68, 68, 0.3)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {plugin.icon}
                    </motion.div>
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
            <h3 className="text-3xl font-bold font-chakra">Comprehensive Security Suite</h3>
            <p className="text-lg text-muted-foreground">
              Complete ecosystem of privacy-first tools for secure communication, data storage, and digital asset management in Web3.
            </p>
            <div className="space-y-4">
              {[
                { text: "Military-grade encryption", icon: Shield },
                { text: "Decentralized architecture", icon: Globe },
                { text: "AI-agent integration", icon: Cpu }
              ].map((feature, index) => (
                <motion.div 
                  key={feature.text}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  data-testid={`plugin-feature-${feature.text.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <motion.div 
                    className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{
                      duration: 3 + index * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <feature.icon className="w-4 h-4 text-white" />
                  </motion.div>
                  <span className="font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

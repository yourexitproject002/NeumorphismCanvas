import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Cloud, Key, Shield, CheckCircle, CreditCard } from "lucide-react";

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
            Core <span className="gradient-text">Security Modules</span>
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
                "End-to-End Encryption",
                "Decentralized Storage", 
                "Zero-Knowledge Architecture"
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
                    <span className="text-white text-xs font-semibold">SENTRIOS MODULES</span>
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
                        <div className="text-green-400 text-xs font-semibold mb-1">SENTRIVAULT</div>
                        <div className="text-white text-xs">Assets secured with encryption</div>
                      </motion.div>
                      <motion.div 
                        className="bg-gray-800 rounded p-2"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.5, delay: 1.0 }}
                      >
                        <div className="text-yellow-400 text-xs font-semibold mb-1">SENTRIVPN</div>
                        <div className="text-white text-xs">Anonymous connection active</div>
                      </motion.div>
                    </div>
                    <motion.div 
                      className="bg-gray-800 rounded p-2"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.5, delay: 1.2 }}
                    >
                      <div className="text-blue-400 text-xs font-semibold mb-1">PRIVACY MONITOR</div>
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
              <h4 className="text-lg font-bold mb-4 font-chakra">SentriOS Core Modules</h4>
              <p className="text-muted-foreground mb-6">
                Comprehensive suite of privacy and security tools designed for Web3 and AI agents to protect your digital life.
              </p>
              
              {/* Plugin Grid */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "SentriMail", color: "bg-primary", icon: <Mail size={16} /> },
                  { name: "SentriCloud", color: "bg-blue-500", icon: <Cloud size={16} /> },
                  { name: "SentriKey", color: "bg-green-500", icon: <Key size={16} /> },
                  { name: "SentriVPN", color: "bg-purple-500", icon: <Shield size={16} /> },
                  { name: "SentriAuth", color: "bg-yellow-500", icon: <CheckCircle size={16} /> },
                  { name: "SentriPay", color: "bg-red-500", icon: <CreditCard size={16} /> }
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
            <h3 className="text-3xl font-bold font-chakra">Comprehensive Security Suite</h3>
            <p className="text-lg text-muted-foreground">
              Complete ecosystem of privacy-first tools for secure communication, data storage, and digital asset management in Web3.
            </p>
            <div className="space-y-4">
              {[
                "Military-grade encryption",
                "Decentralized architecture",
                "AI-agent integration"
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

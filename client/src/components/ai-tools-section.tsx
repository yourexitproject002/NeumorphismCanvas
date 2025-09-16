import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import ChatInterface from "@/components/chat-interface";
import { Shield, Key, Eye, Archive, Wifi, Vault, Mail, User } from "lucide-react";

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
            <span className="text-sm font-semibold text-muted-foreground">Privacy Protection</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold gradient-text font-chakra"
            variants={itemVariants}
          >
            Privacy-First <span className="gradient-text">Security Tools</span>
          </motion.h2>
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
            variants={itemVariants}
          >
            Experience advanced security tools powered by AI that protect your identity, secure your data, and maintain your privacy in the Web3 ecosystem.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-start"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* SentriVault */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="sentrivault-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                <motion.div
                  animate={{
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Archive className="w-6 h-6 text-red-500" />
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold font-chakra">SentriVault</h3>
            </div>
            <p className="text-muted-foreground">
              Multi-layer vault for sensitive data & digital assets with quantum-resistant security protocols and military-grade encryption.
            </p>
            
            {/* Vault Interface Mockup */}
            <div className="neumorphic-inset rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Secure Vault</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Private Keys:</span>
                  <span className="text-sm font-semibold">5 Secured</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Encrypted Files:</span>
                  <span className="text-sm font-semibold">127 Items</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Security Level:</span>
                  <span className="text-sm font-semibold text-green-500">Maximum</span>
                </div>
              </div>
              <Button 
                asChild
                className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold"
                data-testid="access-vault-button"
              >
                <a href="https://console.sentri-os.com" target="_blank" rel="noopener noreferrer">
                  Access Vault
                </a>
              </Button>
            </div>
          </motion.div>

          {/* SentriAuth Feature */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="sentriauth-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                <motion.div
                  animate={{
                    rotateX: [0, 360],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Shield className="w-6 h-6 text-red-500" />
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold font-chakra">SentriAuth</h3>
            </div>
            <p className="text-muted-foreground">
              Web3-native authentication with 2FA & biometrics for seamless and secure identity management. Ask your privacy assistant about security best practices.
            </p>

            {/* Chat Interface */}
            <ChatInterface />
          </motion.div>

          {/* SentriKey */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: 3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="sentrikey-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                <motion.div
                  animate={{
                    rotateZ: [0, 360],
                    scale: [1, 1.1, 1],
                    rotateX: [0, 15, -15, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Key className="w-6 h-6 text-red-500" />
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold font-chakra">SentriKey</h3>
            </div>
            <p className="text-muted-foreground">
              Secure password & key manager with threat detection and hardware wallet integration for ultimate digital security.
            </p>

            {/* Key Manager Display */}
            <div className="neumorphic-inset rounded-xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">Key Management</span>
                <span className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded-full">SECURE</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Passwords:</span>
                  <span className="text-sm font-semibold text-green-500">247 Secured</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">2FA Tokens:</span>
                  <span className="text-sm font-semibold">15 Active</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Hardware Keys:</span>
                  <span className="text-sm font-semibold">3 Connected</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Threat Level:</span>
                  <span className="text-sm font-semibold text-green-500">Low</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Privacy Dashboard */}
          <motion.div 
            className="neumorphic rounded-2xl p-8 space-y-6"
            variants={itemVariants}
            whileHover={{ scale: 1.02, rotateY: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            data-testid="privacy-dashboard-tool"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center">
                <motion.div
                  animate={{
                    rotateY: [0, 180, 360],
                    scale: [1, 1.15, 1],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Eye className="w-6 h-6 text-red-500" />
                </motion.div>
              </div>
              <h3 className="text-2xl font-bold font-chakra">Privacy Dashboard</h3>
            </div>
            <p className="text-muted-foreground">
              Comprehensive privacy monitoring and control center. Track your digital footprint and manage privacy settings across all SentriOS modules.
            </p>

            {/* Plugin Icons */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: "VPN", color: "bg-red-500", icon: Wifi },
                { name: "Vault", color: "bg-red-400", icon: Archive },
                { name: "Mail", color: "bg-red-600", icon: Mail },
                { name: "Auth", color: "bg-red-500", icon: User }
              ].map((plugin, index) => (
                <motion.div
                  key={plugin.name}
                  className="neumorphic-inset rounded-xl p-4 text-center relative overflow-hidden"
                  initial={{ scale: 0.8, opacity: 0, rotateY: -90 }}
                  animate={isInView ? { scale: 1, opacity: 1, rotateY: 0 } : { scale: 0.8, opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.6, delay: 1.2 + index * 0.15 }}
                  whileHover={{ scale: 1.15, rotateY: 10, rotateX: 5 }}
                  data-testid={`privacy-module-${plugin.name.toLowerCase()}`}
                >
                  {/* Particle Effects */}
                  <motion.div
                    className="absolute top-0 left-0 w-full h-full pointer-events-none"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    {[...Array(2)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-red-300/50 rounded-full"
                        style={{
                          left: `${30 + i * 40}%`,
                          top: `${25 + i * 30}%`,
                        }}
                        animate={{
                          y: [-3, 3, -3],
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
                      rotateY: [0, 360],
                      boxShadow: [
                        "0 4px 20px rgba(239, 68, 68, 0.3)",
                        "0 8px 30px rgba(239, 68, 68, 0.5)", 
                        "0 4px 20px rgba(239, 68, 68, 0.3)"
                      ]
                    }}
                    transition={{ 
                      duration: 3 + index * 0.5, 
                      repeat: Infinity,
                      ease: "easeInOut" 
                    }}
                  >
                    <plugin.icon className="w-4 h-4" />
                  </motion.div>
                  <span className="text-xs font-semibold">{plugin.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import ChatInterface from "@/components/chat-interface";
import { Shield, Key, Eye, Archive } from "lucide-react";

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
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Archive className="w-6 h-6 text-primary" />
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
                className="w-full bg-primary text-primary-foreground py-2 rounded-lg text-sm font-semibold"
                data-testid="access-vault-button"
              >
                Access Vault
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
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary" />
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
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Key className="w-6 h-6 text-primary" />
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
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-bold font-chakra">Privacy Dashboard</h3>
            </div>
            <p className="text-muted-foreground">
              Comprehensive privacy monitoring and control center. Track your digital footprint and manage privacy settings across all SentriOS modules.
            </p>

            {/* Plugin Icons */}
            <div className="grid grid-cols-4 gap-4">
              {[
                { name: "VPN", color: "bg-primary" },
                { name: "Vault", color: "bg-green-500" },
                { name: "Mail", color: "bg-blue-500" },
                { name: "Auth", color: "bg-purple-500" }
              ].map((plugin, index) => (
                <motion.div
                  key={plugin.name}
                  className="neumorphic-inset rounded-xl p-4 text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  data-testid={`privacy-module-${plugin.name.toLowerCase()}`}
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
                Launch App
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                variant="outline"
                className="neumorphic px-8 py-4 rounded-lg font-semibold hover:bg-muted transition-colors"
                data-testid="ai-tools-documents"
              >
                Read Docs
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

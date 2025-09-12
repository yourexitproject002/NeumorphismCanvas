import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Key, Eye, Zap, Cloud, Globe, Cpu, Database, Wifi, Server, AlertTriangle } from "lucide-react";

export default function HeroSection() {
  // Background animated icons for privacy/security theme
  const floatingIcons = [
    { Icon: Shield, delay: 0, x: 10, y: 20, size: 24, color: "text-primary/30" },
    { Icon: Lock, delay: 1, x: 80, y: 10, size: 20, color: "text-green-500/30" },
    { Icon: Key, delay: 2, x: 20, y: 70, size: 18, color: "text-blue-500/30" },
    { Icon: Eye, delay: 3, x: 90, y: 60, size: 22, color: "text-purple-500/30" },
    { Icon: Zap, delay: 0.5, x: 60, y: 30, size: 16, color: "text-yellow-500/30" },
    { Icon: Cloud, delay: 1.5, x: 30, y: 50, size: 20, color: "text-cyan-500/30" },
    { Icon: Globe, delay: 2.5, x: 70, y: 80, size: 18, color: "text-indigo-500/30" },
    { Icon: Cpu, delay: 4, x: 15, y: 40, size: 16, color: "text-red-500/30" },
    { Icon: Database, delay: 4.5, x: 85, y: 35, size: 18, color: "text-teal-500/30" },
    { Icon: Wifi, delay: 5, x: 45, y: 15, size: 16, color: "text-orange-500/30" },
    { Icon: Server, delay: 5.5, x: 25, y: 85, size: 20, color: "text-pink-500/30" },
    { Icon: AlertTriangle, delay: 6, x: 75, y: 25, size: 16, color: "text-amber-500/30" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Background blur effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-muted/10 backdrop-blur-3xl" />
        
        {/* Floating Privacy Icons */}
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className={`absolute ${item.color}`}
            style={{ 
              left: `${item.x}%`, 
              top: `${item.y}%`,
              filter: 'blur(0.5px)',
            }}
            initial={{ 
              opacity: 0, 
              scale: 0,
              rotateX: 0,
              rotateY: 0,
              z: 0 
            }}
            animate={{ 
              opacity: [0, 1, 0.8, 1],
              scale: [0, 1.2, 0.8, 1],
              rotateX: [0, 360],
              rotateY: [0, 180],
              z: [0, 50, -50, 0],
              y: [-20, 20, -10, 10]
            }}
            transition={{
              duration: 8 + item.delay,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 0.9, 1],
              }}
              transition={{
                duration: 6 + item.delay,
                repeat: Infinity,
                ease: "linear",
                delay: item.delay * 0.5,
              }}
            >
              <item.Icon size={item.size} />
            </motion.div>
          </motion.div>
        ))}

        {/* Additional 3D geometric shapes */}
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 border border-primary/20 rounded-full"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            background: "linear-gradient(45deg, transparent, rgba(var(--primary), 0.1))",
            backdropFilter: "blur(10px)",
          }}
        />

        <motion.div
          className="absolute bottom-32 right-16 w-24 h-24 border-2 border-green-500/30 rounded-lg"
          animate={{
            rotate: [0, -360],
            x: [0, 20, -20, 0],
            y: [0, -20, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background: "linear-gradient(135deg, transparent, rgba(34, 197, 94, 0.1))",
            backdropFilter: "blur(5px)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center max-w-5xl mx-auto space-y-8">
          {/* Announcement Badge */}
          <motion.div
            className="inline-flex items-center justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="neumorphic px-6 py-3 rounded-full">
              <span className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
                <Shield size={16} className="text-primary" />
                The privacy-first OS for Web3 and AI agents
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight font-chakra">
              <span 
                className="gradient-text block"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary)) 50%, hsl(var(--foreground)) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  textShadow: "0 4px 20px rgba(var(--primary), 0.3)",
                }}
              >
                Privacy at Your Fingertips
              </span>
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            SentriOS gives Web3 users a privacy-first operating system—
            combining secure identity management, encrypted communication, and AI-native integration 
            in one seamless interface. Stay protected from every threat, without switching contexts.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button 
                className="bg-primary text-primary-foreground px-10 py-4 rounded-2xl font-semibold text-lg shadow-2xl"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--primary)) 100%)",
                  boxShadow: "0 10px 40px rgba(var(--primary), 0.4), 0 0 0 1px rgba(var(--primary), 0.1)",
                }}
                data-testid="hero-cta-launch"
              >
                Launch App →
              </Button>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }} 
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <Button 
                variant="outline"
                className="neumorphic px-10 py-4 rounded-2xl font-semibold text-lg border-2 hover:bg-muted/50 transition-all duration-300"
                style={{
                  boxShadow: "0 8px 32px rgba(var(--muted), 0.3)",
                }}
                data-testid="hero-cta-explore"
              >
                Explore Use Cases
              </Button>
            </motion.div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            className="pt-16 flex flex-wrap justify-center items-center gap-8 opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <div className="flex items-center gap-2 text-sm font-medium">
              <Shield size={16} className="text-green-500" />
              Zero-Knowledge
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Lock size={16} className="text-blue-500" />
              End-to-End Encrypted
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Key size={16} className="text-purple-500" />
              Self-Sovereign Identity
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <Database size={16} className="text-cyan-500" />
              Decentralized Storage
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
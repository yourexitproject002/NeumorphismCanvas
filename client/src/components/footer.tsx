import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Twitter, MessageCircle, Settings, FileText } from "lucide-react";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const socialLinks = [
    {
      icon: <Twitter size={20} />,
      href: "#",
      label: "Twitter",
      testId: "social-twitter",
    },
    {
      icon: <MessageCircle size={20} />,
      href: "#",
      label: "Telegram",
      testId: "social-telegram",
    },
    {
      icon: <Settings size={20} />,
      href: "#",
      label: "Discord",
      testId: "social-discord",
    },
    {
      icon: <FileText size={20} />,
      href: "#",
      label: "Documentation",
      testId: "social-docs",
    },
  ];

  return (
    <footer id="socials" className="py-16 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Social Links */}
        <motion.div
          className="flex justify-center space-x-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              className="neumorphic w-12 h-12 rounded-xl flex items-center justify-center neumorphic-hover text-foreground hover:text-primary transition-colors"
              whileHover={{
                scale: 1.1,
                rotateY: 10,
                rotateX: 5,
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
              }
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              data-testid={social.testId}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              className="bg-primary text-primary-foreground px-8 py-4 rounded-lg neumorphic-hover font-semibold text-lg"
              data-testid="footer-early-access"
            >
              Launch App
            </Button>
          </motion.div>
        </motion.div>

        {/* Logo and Copyright */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.div
            className="flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="w-8 h-8 bg-transparent rounded-lg flex items-center justify-center">
              <img
                src="@assets/SentriOS-Logo_1757670167076.png"
                alt="SentriOS"
                className="w-8 h-8"
                data-testid="footer-logo-image"
              />
            </div>
          </motion.div>
          <p
            className="text-sm text-muted-foreground font-chakra"
            data-testid="copyright"
          >
            SentriOS® 2025.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/LOGONOG BG OS (1)_1758079977799.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 neumorphic"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <img src={logoImage} alt="SentriOS" className="w-6 h-6 rounded-lg object-cover" data-testid="logo-image" />
            </div>
            <span className="text-xl font-bold text-foreground font-chakra" data-testid="brand-name">SentriOS</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {[
              { name: 'Home', id: 'home' },
              { name: 'About', id: 'about' },
              { name: 'Features', id: 'features' },
              { name: 'Roadmap', id: 'roadmap' },
              { name: 'Socials', id: 'socials' }
            ].map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-foreground hover:text-primary transition-colors font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                data-testid={`nav-${item.id}`}
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              asChild
              className="hidden md:block bg-primary text-primary-foreground px-6 py-3 rounded-lg neumorphic-hover font-semibold"
              data-testid="cta-early-access"
            >
              <a href="https://console.sentri-os.com" target="_blank" rel="noopener noreferrer">
                Launch App
              </a>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden neumorphic w-10 h-10 rounded-lg flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
            data-testid="mobile-menu-toggle"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden mt-4 space-y-4 ${isOpen ? 'block' : 'hidden'}`}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
        >
          {[
            { name: 'Home', id: 'home' },
            { name: 'About', id: 'about' },
            { name: 'Features', id: 'features' },
            { name: 'Roadmap', id: 'roadmap' },
            { name: 'Socials', id: 'socials' }
          ].map((item) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="block w-full text-left text-foreground hover:text-primary transition-colors font-medium py-2"
              whileHover={{ x: 10 }}
              data-testid={`mobile-nav-${item.id}`}
            >
              {item.name}
            </motion.button>
          ))}
          <Button 
            asChild
            className="w-full bg-primary text-primary-foreground mt-4 rounded-lg neumorphic-hover font-semibold"
            data-testid="mobile-cta-early-access"
          >
            <a href="https://console.sentri-os.com" target="_blank" rel="noopener noreferrer">
              Launch App
            </a>
          </Button>
        </motion.div>
      </div>
    </motion.nav>
  );
}

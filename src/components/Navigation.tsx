import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Hotel", path: "/hotel" },
  { name: "Restaurant", path: "/restaurant" },
  { name: "Gym", path: "/gym" },
  { name: "Contact", path: "/contact" },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      {/* Top Info Bar */}
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: isScrolled ? -50 : 0, opacity: isScrolled ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 bg-primary/80 backdrop-blur-sm hidden lg:block"
      >
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a 
              href="tel:+38733123456" 
              className="flex items-center gap-2 text-primary-foreground/90 text-sm hover:text-accent transition-colors"
            >
              <Phone size={14} className="text-accent" />
              <span>+387 33 123 456</span>
            </a>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary-foreground/90 text-sm hover:text-accent transition-colors"
            >
              <MapPin size={14} className="text-accent" />
              <span>Directions</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-primary-foreground/70 text-sm">Follow Us</span>
            <div className="flex items-center gap-3">
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="text-primary-foreground/80 hover:text-accent transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "top-0 bg-background/95 backdrop-blur-md shadow-luxury py-3"
            : "top-10 bg-transparent py-4"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-colors ${
                isScrolled ? "bg-accent border-accent" : "bg-accent/20 border-accent"
              }`}>
                <span className={`font-display text-2xl font-bold transition-colors ${
                  isScrolled ? "text-accent-foreground" : "text-accent"
                }`}>A</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-display text-xl font-semibold tracking-wide transition-colors ${
                isScrolled ? "text-primary" : "text-primary-foreground"
              }`}>
                Alinar Oasis
              </span>
              <span className={`text-[10px] tracking-[0.3em] uppercase transition-colors ${
                isScrolled ? "text-muted-foreground" : "text-accent"
              }`}>
                Luxury Hotel • Sarajevo
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-body text-sm uppercase tracking-wider transition-colors group ${
                  isScrolled 
                    ? location.pathname === link.path 
                      ? "text-accent font-semibold" 
                      : "text-foreground hover:text-accent"
                    : location.pathname === link.path 
                      ? "text-accent font-semibold" 
                      : "text-primary-foreground hover:text-accent"
                }`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300 ${
                    location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}
            <Button 
              variant={isScrolled ? "gold" : "heroOutline"} 
              size="sm" 
              className="ml-4 uppercase tracking-wider"
              asChild
            >
              <Link to="/contact">Book Now</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden p-2 transition-colors ${
              isScrolled ? "text-foreground" : "text-primary-foreground"
            }`}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-background/98 backdrop-blur-md border-t border-border"
            >
              <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={link.path}
                      className={`block py-2 font-body text-lg uppercase tracking-wide transition-colors ${
                        location.pathname === link.path
                          ? "text-accent font-semibold"
                          : "text-foreground"
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button variant="gold" className="w-full mt-2 uppercase tracking-wider" asChild>
                    <Link to="/contact">Book Now</Link>
                  </Button>
                </motion.div>
                {/* Mobile Contact Info */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-6 pt-6 border-t border-border flex flex-col gap-3"
                >
                  <a 
                    href="tel:+38733123456" 
                    className="flex items-center gap-2 text-muted-foreground text-sm"
                  >
                    <Phone size={14} className="text-accent" />
                    <span>+387 33 123 456</span>
                  </a>
                  <div className="flex items-center gap-4 mt-2">
                    <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                      <Facebook size={20} />
                    </a>
                    <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                      <Instagram size={20} />
                    </a>
                  </div>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}

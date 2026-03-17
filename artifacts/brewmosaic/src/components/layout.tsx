import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Coffee, Menu, X, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/menu", label: "Menu" },
    { href: "/gallery", label: "Gallery" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Texture overlay for entire site */}
      <div 
        className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.03] mix-blend-multiply"
        style={{ 
          backgroundImage: `url('${import.meta.env.BASE_URL}images/pattern-bg.png')`,
          backgroundSize: 'cover'
        }}
      />

      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled || mobileMenuOpen
            ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <img 
                src={`${import.meta.env.BASE_URL}images/logo.png`} 
                alt="BrewMosaic Logo" 
                className="w-10 h-10 object-contain group-hover:scale-105 transition-transform"
              />
              <span className={`font-serif text-2xl font-bold tracking-tight ${isScrolled ? 'text-foreground' : 'text-foreground'}`}>
                Brew<span className="text-primary">Mosaic</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors hover:text-primary relative group ${
                    location === link.href ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {link.label}
                  {location === link.href && (
                    <motion.div
                      layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                    />
                  )}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary/50 rounded-full transition-all group-hover:w-full" />
                </Link>
              ))}
              <Button asChild className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <Link href="/menu">Order Now</Link>
              </Button>
            </nav>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-xl font-serif">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`border-b border-border/50 pb-4 ${
                    location === link.href ? "text-primary font-medium" : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild size="lg" className="mt-4 rounded-xl w-full">
                <Link href="/menu">Order Ahead</Link>
              </Button>
            </nav>
            <div className="mt-auto pb-12 flex justify-center gap-6 text-muted-foreground">
              <Instagram className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              <Facebook className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
              <Twitter className="w-6 h-6 hover:text-primary transition-colors cursor-pointer" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full pt-0">
        {children}
      </main>

      <footer className="bg-[#2C1E16] text-white pt-16 pb-8 border-t-4 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4 group inline-block">
                <span className="font-serif text-2xl font-bold tracking-tight text-white">
                  Brew<span className="text-primary">Mosaic</span>
                </span>
              </Link>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                Crafted coffee and cozy moments in the heart of the city. We source globally and roast locally to bring you the perfect cup.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-medium mb-4 text-white/90">Quick Links</h4>
              <ul className="space-y-3 text-sm text-white/70">
                <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
                <li><Link href="/menu" className="hover:text-primary transition-colors">Our Menu</Link></li>
                <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
                <li><Link href="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-medium mb-4 text-white/90">Contact</h4>
              <ul className="space-y-4 text-sm text-white/70">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0" />
                  <span>42 Mosaic Lane<br />Portland, OR 97201</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>(503) 555-0192</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <span>hello@brewmosaic.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-medium mb-4 text-white/90">Opening Hours</h4>
              <ul className="space-y-2 text-sm text-white/70">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Mon - Fri</span>
                  <span>7:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Saturday</span>
                  <span>8:00 AM - 9:00 PM</span>
                </li>
                <li className="flex justify-between pt-1">
                  <span>Sunday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-sm text-white/50 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} BrewMosaic Café. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

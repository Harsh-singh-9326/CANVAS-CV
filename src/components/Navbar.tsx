import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Templates", href: "#templates" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b-2 border-foreground bg-background"
    >
      <div className="max-w-[1800px] mx-auto">
        <div className="flex items-center justify-between h-16 md:h-20 px-4 md:px-8">
          {/* Logo - Brutalist style */}
          <motion.a 
            href="/"
            className="flex items-center gap-3 group"
            whileHover={{ x: 4 }}
          >
            <div className="w-10 h-10 bg-primary flex items-center justify-center">
              <span className="font-display text-xl font-bold text-primary-foreground">P</span>
            </div>
            <span className="font-display text-xl font-bold tracking-tight hidden sm:block">
              Portfolio<span className="text-primary">X</span>
            </span>
          </motion.a>

          {/* Desktop Navigation - Horizontal line style */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * (index + 1) }}
                className="relative px-5 py-2 text-sm font-body font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </motion.a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-muted-foreground" asChild>
              <a href="/auth">Log In</a>
            </Button>
            <Button variant="brutal" className="group" asChild>
              <a href="/auth">
                Start Building
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden w-10 h-10 border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t-2 border-foreground"
          >
            <div className="flex flex-col">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-4 text-lg font-body font-medium uppercase tracking-wider border-b border-border hover:bg-muted transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="p-4 flex flex-col gap-3">
                <Button variant="ghost" className="justify-center" asChild>
                  <a href="/auth">Log In</a>
                </Button>
                <Button variant="brutal" className="justify-center" asChild>
                  <a href="/auth">
                    Start Building
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
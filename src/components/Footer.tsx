import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, ArrowUpRight } from "lucide-react";

const Footer = () => {
  const links = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Templates", href: "#templates" },
      { name: "Pricing", href: "#pricing" },
      { name: "Examples", href: "#examples" },
    ],
    resources: [
      { name: "Documentation", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Support", href: "#" },
      { name: "Changelog", href: "#" },
    ],
    company: [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Privacy", href: "#" },
      { name: "Terms", href: "#" },
    ],
  };

  const socials = [
    { icon: Github, href: "#", label: "GitHub" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="relative border-t-2 border-foreground bg-background">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 py-16">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <motion.a 
              href="/"
              className="flex items-center gap-3 mb-6 group"
              whileHover={{ x: 4 }}
            >
              <div className="w-12 h-12 bg-primary flex items-center justify-center">
                <span className="font-display text-2xl font-bold text-primary-foreground">P</span>
              </div>
              <span className="font-display text-2xl font-bold tracking-tight">
                Portfolio<span className="text-primary">X</span>
              </span>
            </motion.a>
            <p className="text-muted-foreground font-body max-w-sm mb-8 leading-relaxed">
              Create stunning portfolios with anime characters, beautiful templates, 
              and powerful customization. Stand out from the crowd.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ y: -4 }}
                    className="w-10 h-10 border-2 border-foreground flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-8">
            {Object.entries(links).map(([category, items]) => (
              <div key={category}>
                <h4 className="font-display font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">
                  {category}
                </h4>
                <ul className="space-y-4">
                  {items.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-muted-foreground hover:text-foreground transition-colors text-sm font-body inline-flex items-center gap-1 group"
                      >
                        {link.name}
                        <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t-2 border-foreground flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground font-body">
            © 2024 PortfolioX. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground font-body">
            Made with intention for creators worldwide
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
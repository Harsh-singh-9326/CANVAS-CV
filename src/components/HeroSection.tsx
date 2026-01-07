import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Star, Zap } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-20 md:pt-24 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-lines opacity-40" />
      
      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay" />

      {/* Large decorative number */}
      <div className="absolute top-32 right-8 md:right-16 text-[20vw] font-display font-bold text-muted/20 leading-none select-none pointer-events-none">
        01
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 min-h-[calc(100vh-6rem)] items-center">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-7 xl:col-span-6 py-12 lg:py-0">
            {/* Top tag */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <span className="tag-pill">
                <Zap className="w-3 h-3 mr-1" />
                New Release
              </span>
              <span className="text-sm text-muted-foreground font-body">
                Version 2.0 is here
              </span>
            </motion.div>

            {/* Main Headline - Editorial style */}
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
              className="text-editorial"
            >
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground mb-2">
                Build
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl">
                <span className="highlight-marker">Portfolios</span>
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-muted-foreground mt-2">
                That <span className="text-primary italic">Stand Out</span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-muted-foreground font-body max-w-lg mt-8 leading-relaxed"
            >
              Create stunning, personalized portfolios with anime characters, 
              beautiful templates, and deep customization. 
              <span className="text-foreground font-medium"> No code required.</span>
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Button variant="brutal" size="xl" className="group">
                Start Free Today
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
              <Button variant="editorial" size="xl" className="group">
                View Examples
              </Button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap gap-x-12 gap-y-4 mt-16 pt-8 border-t-2 border-border"
            >
              {[
                { value: "10K+", label: "Creators" },
                { value: "50+", label: "Templates" },
                { value: "4.9", label: "Rating", icon: Star },
              ].map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="text-3xl md:text-4xl font-display font-bold text-foreground">
                    {stat.value}
                  </span>
                  <span className="text-sm text-muted-foreground font-body uppercase tracking-wider flex items-center gap-1">
                    {stat.icon && <stat.icon className="w-3 h-3 fill-primary text-primary" />}
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 xl:col-span-6 relative hidden lg:block"
          >
            {/* Stacked Cards Visual */}
            <div className="relative h-[600px]">
              {/* Background card */}
              <motion.div
                animate={{ rotate: [3, 5, 3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 w-[90%] h-[85%] bg-secondary/20 border-2 border-secondary"
              />
              
              {/* Middle card */}
              <motion.div
                animate={{ rotate: [-2, 0, -2] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 left-4 w-[90%] h-[85%] bg-primary/20 border-2 border-primary"
              />
              
              {/* Main card */}
              <div className="absolute top-0 left-0 w-[90%] h-[85%] bg-card border-2 border-foreground overflow-hidden">
                {/* Browser chrome */}
                <div className="h-10 bg-muted border-b-2 border-foreground flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary" />
                  <div className="w-3 h-3 rounded-full bg-secondary" />
                  <div className="w-3 h-3 rounded-full bg-accent" />
                  <div className="ml-4 flex-1 h-5 bg-background border border-border max-w-[200px]" />
                </div>
                
                {/* Mock content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-primary/20 border-2 border-primary" />
                    <div className="space-y-2">
                      <div className="h-4 w-32 bg-foreground/10" />
                      <div className="h-3 w-24 bg-foreground/5" />
                    </div>
                  </div>
                  
                  <div className="space-y-3 pt-4">
                    <div className="h-3 w-full bg-foreground/10" />
                    <div className="h-3 w-4/5 bg-foreground/10" />
                    <div className="h-3 w-3/5 bg-foreground/10" />
                  </div>
                  
                  <div className="flex gap-3 pt-4">
                    <div className="h-8 w-24 bg-primary" />
                    <div className="h-8 w-24 border-2 border-foreground" />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-6">
                    <div className="h-24 bg-secondary/10 border border-secondary/30" />
                    <div className="h-24 bg-accent/10 border border-accent/30" />
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-1/3 bg-primary text-primary-foreground px-4 py-2 font-body text-sm font-medium uppercase tracking-wider"
              >
                Live Preview
              </motion.div>

              {/* Floating stats */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -left-8 bottom-1/4 bg-card border-2 border-foreground p-4"
              >
                <div className="text-2xl font-display font-bold text-foreground">42+</div>
                <div className="text-xs text-muted-foreground font-body uppercase tracking-wider">Projects</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Marquee Text */}
      <div className="absolute bottom-0 left-0 right-0 border-y-2 border-foreground bg-primary overflow-hidden">
        <div className="animate-marquee whitespace-nowrap py-3 flex">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-primary-foreground font-display text-lg font-bold mx-8 uppercase tracking-wider">
              Build • Create • Showcase • Impress • Deploy •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
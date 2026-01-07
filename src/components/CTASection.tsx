import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-foreground text-background overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--background)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--background)) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Large decorative text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-display font-bold text-background/5 leading-none select-none pointer-events-none whitespace-nowrap">
        START NOW
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Main Headline */}
          <h2 className="text-editorial text-5xl sm:text-6xl md:text-7xl lg:text-8xl mb-8">
            Ready to
            <span className="block mt-2">
              <span className="text-primary">Stand Out?</span>
            </span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-background/70 font-body max-w-xl mx-auto mb-12">
            Start building your stunning portfolio today. 
            <span className="text-background font-medium"> Free forever. No credit card.</span>
          </p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="xl" 
              className="bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground group"
            >
              Start Building Free
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
            <Button 
              variant="outline" 
              size="xl"
              className="border-background text-background hover:bg-background hover:text-foreground"
            >
              View Examples
            </Button>
          </motion.div>

          {/* Trust Signals */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 mt-16 text-sm text-background/60 font-body uppercase tracking-wider"
          >
            {[
              "Free Forever",
              "No Credit Card",
              "Export Anytime",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary" />
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
import { motion } from "framer-motion";
import { MousePointer, Palette, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MousePointer,
    title: "Choose Template",
    description: "Pick from 50+ stunning templates. From minimal to anime-inspired, find your perfect style.",
  },
  {
    number: "02",
    icon: Palette,
    title: "Customize Everything",
    description: "Drag-and-drop sections, upload your work, tweak colors, and add your anime avatar.",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Go Live",
    description: "Hit publish and your portfolio goes live instantly. Share your custom link everywhere.",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-foreground text-background overflow-hidden">
      {/* Grid background */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--background)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--background)) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <span className="inline-flex items-center px-3 py-1 text-xs font-medium uppercase tracking-wider border border-background/50 rounded-full text-background/80 mb-6">
            How It Works
          </span>
          <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Three Steps to
            <span className="block text-primary italic mt-2">Stand Out</span>
          </h2>
          <p className="text-lg md:text-xl text-background/60 font-body">
            Create your professional portfolio in minutes, not hours.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-0">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;
            
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`relative p-8 md:p-12 ${!isLast ? 'border-r-0 md:border-r-2 md:border-background/20' : ''}`}
              >
                {/* Number */}
                <div className="text-7xl md:text-8xl font-display font-bold text-background/10 absolute top-4 right-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 border-2 border-primary bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl md:text-3xl font-semibold text-background mb-4">
                  {step.title}
                </h3>
                <p className="text-background/60 font-body leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow connector for desktop */}
                {!isLast && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-8 bg-primary rotate-45 transform -translate-y-1/2" />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

import { motion } from "framer-motion";
import { 
  Palette, 
  Wand2, 
  Globe, 
  Sparkles, 
  Shield, 
  Zap,
  Layout,
  Code
} from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "50+ Templates",
    description: "From minimal to cyberpunk. Find your perfect style.",
    number: "01",
  },
  {
    icon: Wand2,
    title: "Anime Avatars",
    description: "Unique characters that react and interact with visitors.",
    number: "02",
  },
  {
    icon: Layout,
    title: "Drag & Drop",
    description: "Intuitive builder. No coding skills required.",
    number: "03",
  },
  {
    icon: Globe,
    title: "Custom Domain",
    description: "yourname.portfoliox.dev or your own domain.",
    number: "04",
  },
  {
    icon: Code,
    title: "Dev Friendly",
    description: "GitHub integration, tech stack showcase, code blocks.",
    number: "05",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized for speed. Perfect Lighthouse scores.",
    number: "06",
  },
  {
    icon: Shield,
    title: "SEO Optimized",
    description: "Built-in SEO tools. Get discovered by recruiters.",
    number: "07",
  },
  {
    icon: Sparkles,
    title: "Integrations",
    description: "WhatsApp, LinkedIn, GitHub, Discord, and more.",
    number: "08",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden scroll-mt-24">
      {/* Large decorative number */}
      <div className="absolute top-12 left-8 md:left-16 text-[15vw] font-display font-bold text-muted/10 leading-none select-none pointer-events-none">
        02
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-16 md:mb-24"
        >
          <span className="tag-pill mb-6 inline-flex">Features</span>
          <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Everything You Need
            <span className="block text-muted-foreground mt-2">
              To <span className="text-primary italic">Stand Out</span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-xl">
            Powerful features designed to help you create the most impressive 
            portfolio. No coding required.
          </p>
        </motion.div>

        {/* Features Grid - Asymmetric Layout */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-foreground">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="group relative border-b-2 border-r-2 border-foreground last:border-r-0 md:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r-2 lg:[&:nth-child(4n)]:border-r-0 md:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+2)]:border-b-2 lg:[&:nth-last-child(-n+4)]:border-b-0 hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="p-6 md:p-8 h-full">
                  {/* Number */}
                  <span className="text-xs font-body text-muted-foreground uppercase tracking-wider">
                    {feature.number}
                  </span>
                  
                  {/* Icon */}
                  <div className="mt-6 mb-4">
                    <div className="w-12 h-12 border-2 border-foreground flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                      <Icon className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
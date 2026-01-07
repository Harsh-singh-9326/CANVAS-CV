import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Star } from "lucide-react";

const templates = [
  {
    name: "Minimal Pro",
    category: "Professional",
    accent: "bg-foreground",
    popular: false,
  },
  {
    name: "Cyberpunk",
    category: "Creative",
    accent: "bg-primary",
    popular: true,
  },
  {
    name: "Anime Studio",
    category: "Anime",
    accent: "bg-accent",
    popular: true,
  },
  {
    name: "Developer Dark",
    category: "Developer",
    accent: "bg-secondary",
    popular: false,
  },
];

const TemplatesSection = () => {
  return (
    <section id="templates" className="relative py-24 md:py-32 bg-muted overflow-hidden scroll-mt-24">
      {/* Large decorative number */}
      <div className="absolute top-12 right-8 md:right-16 text-[15vw] font-display font-bold text-background/30 leading-none select-none pointer-events-none">
        03
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="tag-pill mb-6 inline-flex">Templates</span>
            <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
              Find Your
              <span className="block text-muted-foreground mt-2">
                <span className="text-secondary italic">Perfect</span> Style
              </span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Button variant="outline" size="lg" className="group">
              View All 50+ Templates
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </motion.div>
        </div>

        {/* Templates Grid - Magazine layout */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {templates.map((template, index) => (
            <motion.div
              key={template.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative"
            >
              <div className="card-brutal bg-card p-0 overflow-hidden">
                {/* Template Preview */}
                <div className="aspect-[16/10] bg-background relative overflow-hidden border-b-2 border-foreground">
                  {/* Browser Chrome */}
                  <div className="absolute top-0 left-0 right-0 h-8 bg-card border-b border-border flex items-center px-3 gap-2 z-10">
                    <div className={`w-2.5 h-2.5 rounded-full ${template.accent}`} />
                    <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
                    <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/30" />
                  </div>

                  {/* Mock Content */}
                  <div className="absolute inset-0 pt-12 p-6">
                    <div className="space-y-3">
                      <div className={`h-6 w-32 ${template.accent}`} />
                      <div className="h-3 w-48 bg-foreground/10" />
                      <div className="h-3 w-40 bg-foreground/10" />
                      <div className="flex gap-3 mt-4">
                        <div className={`h-8 w-20 ${template.accent}`} />
                        <div className="h-8 w-20 border-2 border-foreground/20" />
                      </div>
                    </div>
                    
                    {/* Grid decoration */}
                    <div className="absolute bottom-6 right-6 grid grid-cols-3 gap-2">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="w-8 h-8 border border-foreground/10" />
                      ))}
                    </div>
                  </div>

                  {/* Popular Badge */}
                  {template.popular && (
                    <div className="absolute top-12 right-4 flex items-center gap-1 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-1 uppercase tracking-wider">
                      <Star className="w-3 h-3" />
                      Popular
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-foreground/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Button variant="default" className="bg-background text-foreground hover:bg-primary hover:text-primary-foreground">
                      Use Template
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Template Info */}
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {template.name}
                    </h3>
                    <p className="text-sm text-muted-foreground font-body uppercase tracking-wider">
                      {template.category}
                    </p>
                  </div>
                  <div className={`w-8 h-8 ${template.accent}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TemplatesSection;
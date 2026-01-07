import { motion } from "framer-motion";
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  FolderOpen, 
  Award,
  Heart,
  Mail,
  BookOpen,
  Check
} from "lucide-react";
import { useState } from "react";

const sections = [
  { icon: User, name: "Hero", description: "Name, title & CTA", enabled: true },
  { icon: BookOpen, name: "About", description: "Your story", enabled: true },
  { icon: GraduationCap, name: "Education", description: "Schools", enabled: true },
  { icon: Briefcase, name: "Experience", description: "Work history", enabled: true },
  { icon: FolderOpen, name: "Projects", description: "GitHub & demos", enabled: true },
  { icon: Code2, name: "Skills", description: "Tech stack", enabled: false },
  { icon: Award, name: "Awards", description: "Certifications", enabled: false },
  { icon: Heart, name: "Favorites", description: "Books & anime", enabled: true },
  { icon: Mail, name: "Contact", description: "Email form", enabled: true },
];

const SectionsShowcase = () => {
  const [enabledSections, setEnabledSections] = useState(
    sections.map(s => s.enabled)
  );

  const toggleSection = (index: number) => {
    setEnabledSections(prev => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Large decorative number */}
      <div className="absolute top-12 left-8 md:left-16 text-[15vw] font-display font-bold text-muted/10 leading-none select-none pointer-events-none">
        04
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
          <span className="tag-pill mb-6 inline-flex">Sections</span>
          <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Toggle Anything
            <span className="block text-muted-foreground mt-2">
              Your <span className="text-accent italic">Rules</span>
            </span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-xl">
            Enable or disable any section. Customize everything. 
            Build exactly what you need.
          </p>
        </motion.div>

        {/* Interactive Sections Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-9 border-2 border-foreground">
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isEnabled = enabledSections[index];
            
            return (
              <motion.button
                key={section.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03, duration: 0.4 }}
                onClick={() => toggleSection(index)}
                className={`relative p-4 md:p-6 border-r border-b border-foreground last:border-r-0 [&:nth-child(3n)]:border-r-0 sm:[&:nth-child(3n)]:border-r sm:[&:nth-child(4n)]:border-r-0 md:[&:nth-child(4n)]:border-r md:[&:nth-child(5n)]:border-r-0 lg:[&:nth-child(5n)]:border-r lg:[&:nth-child(9n)]:border-r-0 transition-all ${
                  isEnabled 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-background hover:bg-muted'
                }`}
              >
                {/* Enabled indicator */}
                {isEnabled && (
                  <div className="absolute top-2 right-2">
                    <Check className="w-3 h-3" />
                  </div>
                )}
                
                <div className="flex flex-col items-center text-center">
                  <Icon className={`w-6 h-6 mb-2 ${isEnabled ? '' : 'text-muted-foreground'}`} />
                  <span className={`text-xs font-body font-medium uppercase tracking-wider ${isEnabled ? '' : 'text-muted-foreground'}`}>
                    {section.name}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          <span className="text-4xl font-display font-bold text-primary">
            {enabledSections.filter(Boolean).length}
          </span>
          <span className="text-muted-foreground font-body uppercase tracking-wider">
            Sections Enabled
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default SectionsShowcase;
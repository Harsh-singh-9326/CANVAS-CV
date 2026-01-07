import { motion } from "framer-motion";

const brands = [
  "Google",
  "Meta",
  "Apple",
  "Netflix",
  "Spotify",
  "Adobe",
  "Figma",
  "Stripe",
];

const TrustedBySection = () => {
  return (
    <section className="relative py-12 md:py-16 border-y-2 border-border bg-muted/30 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center gap-8 md:gap-16"
        >
          {/* Label */}
          <div className="shrink-0">
            <span className="text-sm font-body uppercase tracking-widest text-muted-foreground">
              Trusted by creators at
            </span>
          </div>

          {/* Logos marquee */}
          <div className="relative flex-1 overflow-hidden">
            <div className="flex gap-12 md:gap-16 animate-marquee">
              {[...brands, ...brands].map((brand, index) => (
                <span
                  key={`${brand}-${index}`}
                  className="text-xl md:text-2xl font-display font-bold text-muted-foreground/50 whitespace-nowrap hover:text-foreground transition-colors"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustedBySection;

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is PortfolioX really free?",
    answer: "Yes! Our core features are completely free forever. You can create a stunning portfolio, use templates, and share your custom link at no cost. We offer premium features like custom domains and advanced analytics for power users.",
  },
  {
    question: "Can I use my own domain?",
    answer: "Absolutely. You get a free yourname.portfoliox.dev subdomain, or you can connect your own custom domain with our Pro plan. Setup takes just 5 minutes.",
  },
  {
    question: "How do the anime avatars work?",
    answer: "Choose from our library of 100+ anime-style characters or upload your own. They can be positioned anywhere on your portfolio and even react to cursor movement for an interactive experience.",
  },
  {
    question: "Do I need coding skills?",
    answer: "Not at all! PortfolioX is designed for everyone. Our drag-and-drop builder and intuitive controls make it easy to create professional portfolios without writing a single line of code.",
  },
  {
    question: "Can I export my portfolio?",
    answer: "Yes! You can export your portfolio as a static website, PDF resume, or full project files. Take your work anywhere.",
  },
  {
    question: "How fast will my portfolio load?",
    answer: "Extremely fast. Our portfolios are optimized for performance with lazy loading, optimized images, and edge caching. Most portfolios achieve 95+ Lighthouse scores.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden scroll-mt-24">
      {/* Large decorative text */}
      <div className="absolute top-12 right-8 md:right-16 text-[15vw] font-display font-bold text-muted/10 leading-none select-none pointer-events-none">
        FAQ
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left - Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <span className="tag-pill mb-6 inline-flex">FAQ</span>
            <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl mb-6">
              Got
              <span className="block text-muted-foreground mt-2">
                <span className="text-secondary italic">Questions?</span>
              </span>
            </h2>
            <p className="text-lg text-muted-foreground font-body max-w-md">
              Everything you need to know about PortfolioX. Can't find what you're 
              looking for? Reach out to our support team.
            </p>
          </motion.div>

          {/* Right - Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-2 border-foreground bg-card px-6 data-[state=open]:bg-muted"
                >
                  <AccordionTrigger className="font-display text-lg font-semibold text-left hover:no-underline py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground font-body pb-6 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

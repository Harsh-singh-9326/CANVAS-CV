import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "UI/UX Designer",
    avatar: "SC",
    content: "Finally, a portfolio builder that doesn't look generic. The anime character feature got me 3x more recruiter callbacks!",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Full Stack Developer",
    avatar: "MJ",
    content: "The GitHub integration is seamless. My contribution graph is always up to date and looks incredible.",
    rating: 5,
  },
  {
    name: "Yuki Tanaka",
    role: "Game Developer",
    avatar: "YT",
    content: "The cyberpunk template perfectly matches my aesthetic. Built my entire portfolio in under 30 minutes.",
    rating: 5,
  },
  {
    name: "Emma Williams",
    role: "Motion Designer",
    avatar: "EW",
    content: "I love how the animations feel premium but don't slow down the site. Perfect balance.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="relative py-24 md:py-32 overflow-hidden scroll-mt-24">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-lines opacity-20" />
      
      {/* Large decorative quote */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[30vw] font-display font-bold text-muted/5 leading-none select-none pointer-events-none">
        "
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-4 md:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <span className="tag-pill mb-6 inline-flex">Testimonials</span>
          <h2 className="text-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            Loved by
            <span className="block text-primary italic mt-2">Creators</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground font-body">
            Join thousands of designers, developers, and creatives who've 
            transformed their online presence.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="card-brutal bg-card p-6 md:p-8 h-full relative overflow-hidden">
                {/* Quote icon */}
                <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/20" />
                
                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-lg md:text-xl font-body text-foreground leading-relaxed mb-8">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center text-primary-foreground font-display font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground font-body">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

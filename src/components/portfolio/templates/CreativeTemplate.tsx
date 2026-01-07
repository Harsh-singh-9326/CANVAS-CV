import { motion, useScroll, useTransform } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, Palette, Brush, PenTool } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef } from "react";
import { isSafeUrl, isSafeImageUrl, isSafeEmail } from "@/lib/url-validation";
import { FavoritesSection } from "@/components/portfolio/FavoritesSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { GitHubContributionGraph } from "@/components/portfolio/GitHubContributionGraph";
import { BlogSection } from "@/components/portfolio/BlogSection";
import { ContactForm } from "@/components/portfolio/ContactForm";

interface Section {
  id: string;
  section_type: string;
  title: string;
  content: any;
  sort_order: number;
  is_enabled: boolean;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  cover_image_url?: string;
  published_at?: string;
  created_at: string;
}

interface CreativeTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const CreativeTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: CreativeTemplateProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const heroSection = sections.find(s => s.section_type === "hero");
  const aboutSection = sections.find(s => s.section_type === "about");
  const experienceSection = sections.find(s => s.section_type === "experience");
  const projectsSection = sections.find(s => s.section_type === "projects");
  const skillsSection = sections.find(s => s.section_type === "skills");
  const contactSection = sections.find(s => s.section_type === "contact");
  const gallerySection = sections.find(s => s.section_type === "gallery");
  const hobbiesSection = sections.find(s => s.section_type === "hobbies");
  const quotesSection = sections.find(s => s.section_type === "quotes");
  const favoritesSection = sections.find(s => s.section_type === "favorites");
  const githubSection = sections.find(s => s.section_type === "github");

  const gradientFrom = gradient?.from || "#1a1a2e";
  const gradientTo = gradient?.to || "#16213e";

  // Color palette
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];

  return (
    <div 
      ref={containerRef} 
      className="min-h-screen text-white overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})` }}
    >
      {/* Animated color blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {colors.map((color, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full mix-blend-screen filter blur-[80px]"
            style={{
              background: color,
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              x: [0, 50 * (i % 2 === 0 ? 1 : -1), 0],
              y: [0, 30 * (i % 2 === 0 ? -1 : 1), 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      {heroSection && (
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="text-center relative z-10 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              {/* Rotating ring decoration */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-32 border border-white/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-48 border border-white/5 rounded-full"
              />

              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 text-sm tracking-widest uppercase mb-8 text-white/60"
              >
                <Palette className="w-4 h-4" />
                Creative Portfolio
              </motion.span>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold leading-none mb-8">
                {(heroSection.content.name || "Creative").split('').map((char: string, i: number) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="inline-block"
                    style={{ color: colors[i % colors.length] }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto mb-12"
              >
                {heroSection.content.tagline || "Crafting digital experiences with passion"}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
              >
                <Button
                  size="lg"
                  className="bg-white text-[#1a1a2e] hover:bg-white/90 rounded-full px-10 py-6 text-lg font-medium"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Brush className="w-5 h-5 mr-2" />
                  {heroSection.content.cta_text || "Let's Create Together"}
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50"
          >
            <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1.5 h-1.5 bg-current rounded-full"
              />
            </div>
          </motion.div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section className="relative py-32 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-16 items-center"
            >
              <div>
                <motion.div
                  initial={{ scale: 0.8, rotate: -5 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  className="aspect-square rounded-3xl overflow-hidden relative"
                  style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <PenTool className="w-32 h-32 text-white/30" />
                  </div>
                </motion.div>
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ color: colors[2] }}>
                  About Me
                </h2>
                <p className="text-xl text-white/80 leading-relaxed">
                  {aboutSection.content.bio}
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Experience Section - Horizontal scroll cards */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-16"
              style={{ color: colors[3] }}
            >
              Experience
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div
                    className="absolute inset-0 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity"
                    style={{ background: `linear-gradient(135deg, ${colors[index % colors.length]}, ${colors[(index + 1) % colors.length]})` }}
                  />
                  <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: colors[index % colors.length] }}
                      >
                        💼
                      </div>
                      <span className="text-sm text-white/50 bg-white/10 px-3 py-1 rounded-full">{item.duration}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{item.role}</h3>
                    <p className="text-white/60 mb-4">{item.company}</p>
                    <p className="text-white/70">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section - Masonry style */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-16 text-center"
              style={{ color: colors[4] }}
            >
              Featured Work
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`group relative ${index === 0 || index === 3 ? 'md:row-span-2' : ''}`}
                >
                  <div
                    className="aspect-square md:aspect-auto md:h-full rounded-3xl overflow-hidden relative"
                    style={{ background: `linear-gradient(135deg, ${colors[index % colors.length]}30, ${colors[(index + 2) % colors.length]}30)` }}
                  >
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                      <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
                      <p className="text-white/70 mb-4 text-sm">{item.description}</p>
                      {item.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {item.tags.slice(0, 3).map((tag: string, i: number) => (
                            <span
                              key={i}
                              className="text-xs px-3 py-1 rounded-full"
                              style={{ background: colors[i % colors.length] + '40', color: colors[i % colors.length] }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-3">
                        {item.link && isSafeUrl(item.link) && (
                          <Button size="sm" className="rounded-full bg-white text-black hover:bg-white/90" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View
                            </a>
                          </Button>
                        )}
                        {item.github && isSafeUrl(item.github) && (
                          <Button size="sm" variant="outline" className="rounded-full border-white/30 hover:bg-white/10" asChild>
                            <a href={item.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Default content */}
                    <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-0 transition-opacity">
                      <span className="text-6xl">{['🎨', '🚀', '💡', '✨'][index % 4]}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skillsSection && skillsSection.content.items?.length > 0 && (
        <SkillsSection items={skillsSection.content.items} themeMode={themeMode} gradient={gradient} />
      )}

      {/* Gallery Section */}
      {gallerySection && gallerySection.content.images?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-16 text-center"
              style={{ color: colors[6] }}
            >
              Gallery
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {gallerySection.content.images.map((image: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className={`relative rounded-2xl overflow-hidden ${index % 3 === 0 ? 'col-span-2 row-span-2' : ''}`}
                >
                  <div className="aspect-square">
                    {isSafeImageUrl(image.url) && (
                      <img src={image.url} alt={image.caption || ""} className="w-full h-full object-cover" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
                      {image.caption && <p className="text-white text-sm">{image.caption}</p>}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hobbies Section */}
      {hobbiesSection && hobbiesSection.content.items?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-16 text-center"
              style={{ color: colors[0] }}
            >
              Beyond Work
            </motion.h2>

            <div className="grid md:grid-cols-3 gap-6">
              {hobbiesSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, rotateY: 90 }}
                  whileInView={{ opacity: 1, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group perspective"
                >
                  <div
                    className="rounded-2xl p-8 text-center hover:scale-105 transition-transform"
                    style={{ background: `linear-gradient(135deg, ${colors[index % colors.length]}40, ${colors[(index + 1) % colors.length]}40)` }}
                  >
                    <span className="text-5xl mb-4 block">{item.icon || "🎯"}</span>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-white/50 mb-2">{item.category}</p>
                    <p className="text-white/70 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quotes Section */}
      {quotesSection && quotesSection.content.quotes?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-4xl mx-auto">
            {quotesSection.content.quotes.map((quote: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-20 last:mb-0 text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative inline-block"
                >
                  <span className="absolute -left-8 -top-8 text-6xl opacity-30" style={{ color: colors[index % colors.length] }}>"</span>
                  <p className="text-3xl md:text-4xl font-light leading-relaxed">
                    {quote.text}
                  </p>
                  <span className="absolute -right-8 -bottom-8 text-6xl opacity-30" style={{ color: colors[index % colors.length] }}>"</span>
                </motion.div>
                {quote.author && (
                  <p className="mt-8 text-lg" style={{ color: colors[index % colors.length] }}>
                    — {quote.author}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* Favorites Section */}
      {favoritesSection && favoritesSection.content.items?.length > 0 && (
        <FavoritesSection items={favoritesSection.content.items} themeMode={themeMode} gradient={gradient} />
      )}

      {/* Blog Section */}
      {blogPosts && blogPosts.length > 0 && (
        <BlogSection 
          posts={blogPosts} 
          portfolioSlug={portfolioSlug}
          themeColors={{ primary: "#4ECDC4" }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="relative py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-5xl font-bold mb-12"
              style={{ background: `linear-gradient(135deg, ${colors.join(', ')})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              Commit History
            </motion.h2>
            <GitHubContributionGraph 
              username={githubSection.content.username} 
              themeMode={themeMode} 
              gradient={gradient} 
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      {contactSection && (
        <section id="contact" className="relative py-32 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-5xl md:text-7xl font-bold mb-8"
                style={{ background: `linear-gradient(135deg, ${colors.join(', ')})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                Let's Create Magic
              </h2>
              <p className="text-xl text-white/70 mb-12">Ready to bring your vision to life?</p>

              <div className="flex flex-wrap justify-center gap-4">
                {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                  <Button
                    size="lg"
                    className="rounded-full px-8"
                    style={{ background: colors[0] }}
                    asChild
                  >
                    <a href={`mailto:${contactSection.content.email}`}>
                      <Mail className="w-5 h-5 mr-2" />
                      Say Hello
                    </a>
                  </Button>
                )}
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <Button size="lg" variant="outline" className="rounded-full border-white/30 hover:bg-white/10" asChild>
                    <a href={contactSection.content.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <Button size="lg" variant="outline" className="rounded-full border-white/30 hover:bg-white/10" asChild>
                    <a href={contactSection.content.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <Button size="lg" variant="outline" className="rounded-full border-white/30 hover:bg-white/10" asChild>
                    <a href={contactSection.content.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="w-5 h-5" />
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-white/50 text-sm">
          Crafted with creativity ✨
        </div>
      </footer>
    </div>
  );
};

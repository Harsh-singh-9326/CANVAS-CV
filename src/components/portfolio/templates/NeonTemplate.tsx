import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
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

interface NeonTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const NeonTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: NeonTemplateProps) => {
  const heroSection = sections.find(s => s.section_type === "hero");
  const aboutSection = sections.find(s => s.section_type === "about");
  const experienceSection = sections.find(s => s.section_type === "experience");
  const projectsSection = sections.find(s => s.section_type === "projects");
  const skillsSection = sections.find(s => s.section_type === "skills");
  const contactSection = sections.find(s => s.section_type === "contact");
  const quotesSection = sections.find(s => s.section_type === "quotes");
  const favoritesSection = sections.find(s => s.section_type === "favorites");
  const githubSection = sections.find(s => s.section_type === "github");

  const isDark = themeMode === "dark";
  const gradientFrom = gradient?.from || "#000000";
  const gradientTo = gradient?.to || "#0a0a0a";

  const neonPink = "#ff00ff";
  const neonCyan = "#00ffff";
  const neonYellow = "#ffff00";

  return (
    <div 
      className="min-h-screen text-white overflow-hidden relative"
      style={{ background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})` }}
    >
      {/* Neon grid lines */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(${neonPink}40 1px, transparent 1px),
              linear-gradient(90deg, ${neonCyan}40 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      {/* Floating neon orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-[100px]"
          style={{ background: `${neonPink}30` }}
        />
        <motion.div
          animate={{ y: [0, 30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[120px]"
          style={{ background: `${neonCyan}30` }}
        />
      </div>

      {/* Hero Section */}
      {heroSection && (
        <section className="min-h-screen flex items-center justify-center px-6 relative z-10">
          <div className="text-center max-w-4xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <Zap className="w-12 h-12" style={{ color: neonYellow, filter: `drop-shadow(0 0 20px ${neonYellow})` }} />
              </motion.div>

              <h1 
                className="text-6xl md:text-8xl lg:text-9xl font-black mb-8"
                style={{ 
                  textShadow: `0 0 40px ${neonPink}, 0 0 80px ${neonPink}50`,
                  color: 'white'
                }}
              >
                {heroSection.content.name || "NEON"}
              </h1>

              <p 
                className="text-xl md:text-2xl font-light mb-12 tracking-widest uppercase"
                style={{ color: neonCyan, textShadow: `0 0 20px ${neonCyan}` }}
              >
                {heroSection.content.tagline || "Digital Creator"}
              </p>

              <Button
                size="lg"
                className="rounded-none border-2 bg-transparent hover:bg-white/10 px-12 py-6 text-lg font-bold tracking-wider"
                style={{ 
                  borderColor: neonPink, 
                  color: neonPink,
                  boxShadow: `0 0 20px ${neonPink}50, inset 0 0 20px ${neonPink}20`
                }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {heroSection.content.cta_text || "CONNECT"}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-8 md:p-12"
              style={{ 
                border: `1px solid ${neonCyan}50`,
                boxShadow: `0 0 30px ${neonCyan}20, inset 0 0 30px ${neonCyan}10`
              }}
            >
              <span 
                className="absolute -top-4 left-8 px-4 py-1 text-sm font-bold tracking-widest"
                style={{ background: gradientFrom, color: neonCyan }}
              >
                ABOUT
              </span>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-300">
                {aboutSection.content.bio}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {skillsSection && skillsSection.content.items?.length > 0 && (
        <SkillsSection items={skillsSection.content.items} themeMode={themeMode} gradient={gradient} />
      )}

      {/* Projects Section */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-16 text-center"
              style={{ textShadow: `0 0 30px ${neonCyan}` }}
            >
              PROJECTS
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative overflow-hidden"
                  style={{ border: `1px solid ${neonPink}30` }}
                >
                  <div 
                    className="aspect-video flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${neonPink}10, ${neonCyan}10)` }}
                  >
                    <span className="text-6xl opacity-30">⚡</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-2" style={{ color: neonPink }}>{item.name}</h3>
                    <p className="text-gray-400 mb-4 text-sm">{item.description}</p>
                    {item.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {item.tags.map((tag: string, i: number) => (
                          <span 
                            key={i} 
                            className="text-xs px-2 py-1"
                            style={{ 
                              border: `1px solid ${neonCyan}50`,
                              color: neonCyan
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-3">
                      {item.link && isSafeUrl(item.link) && (
                        <a 
                          href={item.link} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                          style={{ color: neonYellow }}
                        >
                          <ExternalLink className="w-4 h-4" /> View
                        </a>
                      )}
                      {item.github && isSafeUrl(item.github) && (
                        <a 
                          href={item.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm hover:opacity-80 transition-opacity text-gray-400"
                        >
                          <Github className="w-4 h-4" /> Code
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quotes Section - keep inline */}
      {quotesSection && quotesSection.content.quotes?.length > 0 && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            {quotesSection.content.quotes.map((quote: any, index: number) => (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-center mb-16 last:mb-0"
              >
                <p 
                  className="text-2xl md:text-4xl font-light italic mb-6"
                  style={{ textShadow: `0 0 20px ${neonPink}30` }}
                >
                  "{quote.text}"
                </p>
                {quote.author && (
                  <cite className="text-sm tracking-wider not-italic" style={{ color: neonCyan }}>
                    — {quote.author}
                  </cite>
                )}
              </motion.blockquote>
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
          themeColors={{ primary: neonPink }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black mb-12 text-center"
              style={{ color: neonCyan, textShadow: `0 0 30px ${neonCyan}50` }}
            >
              GITHUB_ACTIVITY
            </motion.h2>
            <GitHubContributionGraph 
              username={githubSection.content.username} 
              themeMode={themeMode} 
              gradient={gradient || { from: neonCyan, to: neonPink }} 
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      {contactSection && (
        <section id="contact" className="py-32 px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 
                className="text-4xl md:text-6xl font-black mb-8"
                style={{ textShadow: `0 0 40px ${neonYellow}` }}
              >
                LET'S CONNECT
              </h2>

              {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                <a
                  href={`mailto:${contactSection.content.email}`}
                  className="inline-block text-xl md:text-2xl font-light mb-12 hover:opacity-80 transition-opacity"
                  style={{ color: neonCyan, textShadow: `0 0 10px ${neonCyan}50` }}
                >
                  {contactSection.content.email}
                </a>
              )}

              <div className="flex justify-center gap-6 mt-8">
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <a
                    href={contactSection.content.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ border: `1px solid ${neonPink}50`, color: neonPink }}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <a
                    href={contactSection.content.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ border: `1px solid ${neonCyan}50`, color: neonCyan }}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <a
                    href={contactSection.content.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 flex items-center justify-center hover:opacity-80 transition-opacity"
                    style={{ border: `1px solid ${neonYellow}50`, color: neonYellow }}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 relative z-10" style={{ borderTop: `1px solid ${neonPink}20` }}>
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-gray-500">
          <span>© {new Date().getFullYear()}</span>
          <span style={{ color: neonCyan }}>NEON</span>
        </div>
      </footer>
    </div>
  );
};

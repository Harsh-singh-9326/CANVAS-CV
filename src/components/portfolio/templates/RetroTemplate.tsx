import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, Star, Play, Heart } from "lucide-react";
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

interface RetroTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const RetroTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: RetroTemplateProps) => {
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
  const gradientFrom = gradient?.from || (isDark ? "#1a0a0a" : "#fff5f0");
  const gradientTo = gradient?.to || (isDark ? "#0a0a1a" : "#f0f5ff");

  // Retro colors
  const colors = {
    orange: "#ff6b35",
    yellow: "#f7c948",
    teal: "#00b4a8",
    pink: "#ff3366",
    cream: isDark ? "#faf3e0" : "#1a1a2e"
  };

  const textColor = isDark ? "#faf3e0" : "#1a1a2e";
  const mutedText = isDark ? "#a8a090" : "#6b7280";

  return (
    <div 
      className="min-h-screen overflow-hidden"
      style={{ 
        background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})`,
        color: textColor
      }}
    >
      {/* Retro pattern overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-5">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(circle, ${colors.orange} 1px, transparent 1px),
              radial-gradient(circle, ${colors.teal} 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px'
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2"
          >
            <Star className="w-6 h-6" style={{ color: colors.yellow }} />
            <span className="font-bold tracking-wider">RETRO</span>
          </motion.div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#about" className="hover:opacity-70 transition-opacity tracking-wide">ABOUT</a>
            <a href="#work" className="hover:opacity-70 transition-opacity tracking-wide">WORK</a>
            <a href="#contact" className="hover:opacity-70 transition-opacity tracking-wide">CONTACT</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {heroSection && (
        <section className="min-h-screen flex items-center px-6 pt-20 relative">
          <div className="max-w-6xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <motion.div
                  initial={{ rotate: -5 }}
                  animate={{ rotate: 0 }}
                  className="inline-block px-4 py-2 mb-6 text-sm font-bold tracking-widest"
                  style={{ background: colors.yellow, color: '#1a1a2e' }}
                >
                  WELCOME
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-none mb-6">
                  <span style={{ color: colors.orange }}>{heroSection.content.name?.split(' ')[0] || "RETRO"}</span>
                  <br />
                  <span>{heroSection.content.name?.split(' ').slice(1).join(' ') || "VIBES"}</span>
                </h1>

                <p className="text-xl md:text-2xl mb-8 leading-relaxed" style={{ color: mutedText }}>
                  {heroSection.content.tagline || "Bringing back the classics"}
                </p>

                <div className="flex gap-4">
                  <Button
                    size="lg"
                    className="rounded-none font-bold tracking-wider px-8"
                    style={{ background: colors.orange, color: '#fff' }}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    {heroSection.content.cta_text || "SAY HELLO"}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-none font-bold tracking-wider px-8"
                    style={{ borderColor: textColor, color: textColor }}
                    onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    VIEW WORK
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative hidden lg:block"
              >
                <div 
                  className="aspect-square max-w-md mx-auto relative"
                  style={{ background: `linear-gradient(135deg, ${colors.orange}, ${colors.pink})` }}
                >
                  <div className="absolute inset-4 flex items-center justify-center" style={{ background: isDark ? '#0a0a0a' : '#fff' }}>
                    <span className="text-9xl">✦</span>
                  </div>
                  {/* Decorative elements */}
                  <motion.div 
                    className="absolute -top-4 -right-4 w-8 h-8"
                    style={{ background: colors.yellow }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  />
                  <motion.div 
                    className="absolute -bottom-4 -left-4 w-12 h-12"
                    style={{ background: colors.teal }}
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section id="about" className="py-32 px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div 
                className="absolute -left-4 top-0 bottom-0 w-2"
                style={{ background: colors.teal }}
              />
              <h2 
                className="text-sm font-bold tracking-widest mb-6"
                style={{ color: colors.teal }}
              >
                ABOUT ME
              </h2>
              <p className="text-2xl md:text-3xl font-light leading-relaxed">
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
        <section id="work" className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-16"
            >
              SELECTED <span style={{ color: colors.orange }}>WORK</span>
            </motion.h2>

            <div className="space-y-16">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="grid md:grid-cols-2 gap-8 items-center"
                  style={{ flexDirection: index % 2 === 1 ? 'row-reverse' : 'row' }}
                >
                  <div 
                    className="aspect-video relative overflow-hidden"
                    style={{ 
                      background: `linear-gradient(135deg, ${[colors.orange, colors.teal, colors.pink][index % 3]}30, ${[colors.teal, colors.pink, colors.yellow][index % 3]}30)` 
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl opacity-20">0{index + 1}</span>
                    </div>
                  </div>
                  <div>
                    <span 
                      className="text-sm font-bold tracking-widest"
                      style={{ color: [colors.orange, colors.teal, colors.pink][index % 3] }}
                    >
                      PROJECT 0{index + 1}
                    </span>
                    <h3 className="text-3xl md:text-4xl font-black mt-2 mb-4">{item.name}</h3>
                    <p style={{ color: mutedText }} className="mb-6">{item.description}</p>
                    {item.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {item.tags.map((tag: string, i: number) => (
                          <span 
                            key={i}
                            className="text-xs font-bold tracking-wide px-3 py-1"
                            style={{ 
                              border: `2px solid ${[colors.orange, colors.teal, colors.pink, colors.yellow][i % 4]}`,
                              color: [colors.orange, colors.teal, colors.pink, colors.yellow][i % 4]
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-4">
                      {item.link && isSafeUrl(item.link) && (
                        <a 
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-bold hover:opacity-70 transition-opacity"
                          style={{ color: colors.orange }}
                        >
                          <Play className="w-4 h-4" /> VIEW LIVE
                        </a>
                      )}
                      {item.github && isSafeUrl(item.github) && (
                        <a 
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-bold hover:opacity-70 transition-opacity"
                          style={{ color: mutedText }}
                        >
                          <Github className="w-4 h-4" /> SOURCE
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

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="py-32 px-6" style={{ background: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }}>
          <div className="max-w-4xl mx-auto">
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-16"
            >
              EXPERIENCE
            </motion.h2>

            <div className="space-y-8">
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-6"
                >
                  <div 
                    className="w-4 h-4 mt-2 flex-shrink-0"
                    style={{ background: [colors.orange, colors.teal, colors.pink][index % 3] }}
                  />
                  <div className="flex-1 pb-8" style={{ borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <h3 className="text-xl font-bold">{item.role}</h3>
                      <span 
                        className="text-sm font-bold px-3 py-1 inline-block w-fit"
                        style={{ background: [colors.orange, colors.teal, colors.pink][index % 3], color: '#fff' }}
                      >
                        {item.duration}
                      </span>
                    </div>
                    <p className="font-bold mb-2" style={{ color: [colors.orange, colors.teal, colors.pink][index % 3] }}>{item.company}</p>
                    <p style={{ color: mutedText }}>{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quotes Section */}
      {quotesSection && quotesSection.content.quotes?.length > 0 && (
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            {quotesSection.content.quotes.map((quote: any, index: number) => (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-16 last:mb-0"
              >
                <Star className="w-8 h-8 mx-auto mb-6" style={{ color: colors.yellow }} />
                <p className="text-3xl md:text-4xl font-light italic leading-relaxed mb-6">
                  "{quote.text}"
                </p>
                {quote.author && (
                  <cite className="text-sm font-bold tracking-widest not-italic" style={{ color: colors.teal }}>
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
          themeColors={{ primary: colors.orange }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black mb-12 text-center"
              style={{ color: colors.orange }}
            >
              CODE <span style={{ color: colors.teal }}>JAMS</span>
            </motion.h2>
            <GitHubContributionGraph 
              username={githubSection.content.username} 
              themeMode={themeMode} 
              gradient={gradient || { from: colors.orange, to: colors.teal }} 
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      {contactSection && (
        <section id="contact" className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-6xl font-black mb-8">
                LET'S <span style={{ color: colors.orange }}>TALK</span>
              </h2>

              <p className="text-xl mb-12" style={{ color: mutedText }}>
                Got a project in mind? Let's create something groovy together.
              </p>

              {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                <a
                  href={`mailto:${contactSection.content.email}`}
                  className="inline-block font-bold text-2xl md:text-3xl hover:opacity-70 transition-opacity mb-12"
                  style={{ color: colors.orange }}
                >
                  {contactSection.content.email}
                </a>
              )}

              <div className="flex justify-center gap-4">
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <a
                    href={contactSection.content.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 flex items-center justify-center hover:opacity-70 transition-opacity"
                    style={{ background: colors.teal, color: '#fff' }}
                  >
                    <Github className="w-6 h-6" />
                  </a>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <a
                    href={contactSection.content.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 flex items-center justify-center hover:opacity-70 transition-opacity"
                    style={{ background: colors.pink, color: '#fff' }}
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <a
                    href={contactSection.content.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-14 h-14 flex items-center justify-center hover:opacity-70 transition-opacity"
                    style={{ background: colors.yellow, color: '#1a1a2e' }}
                  >
                    <Twitter className="w-6 h-6" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer 
        className="py-8 px-6"
        style={{ borderTop: `2px solid ${colors.orange}` }}
      >
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4" style={{ color: colors.pink }} />
            <span className="font-bold">Made with love</span>
          </div>
          <span style={{ color: mutedText }}>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
};

import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, Zap, Code2, Terminal } from "lucide-react";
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

interface CyberpunkTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const CyberpunkTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: CyberpunkTemplateProps) => {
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

  const gradientFrom = gradient?.from || "#0a0014";
  const gradientTo = gradient?.to || "#1a0a2e";

  return (
    <div 
      className="min-h-screen text-white overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})` }}
    >
      {/* Animated grid background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(138, 43, 226, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(138, 43, 226, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'grid-move 20s linear infinite',
        }} />
      </div>

      {/* Neon glow orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[150px]"
        />
      </div>

      {/* Hero Section */}
      {heroSection && (
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="relative z-10 text-center max-w-4xl">
            {/* Glitch effect name */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tight relative">
                <span className="relative inline-block">
                  <span className="absolute inset-0 text-cyan-400 animate-pulse" style={{ clipPath: 'inset(0 0 50% 0)', transform: 'translateX(-2px)' }}>
                    {heroSection.content.name || "CYBER_DEV"}
                  </span>
                  <span className="absolute inset-0 text-pink-500" style={{ clipPath: 'inset(50% 0 0 0)', transform: 'translateX(2px)' }}>
                    {heroSection.content.name || "CYBER_DEV"}
                  </span>
                  <span className="relative bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
                    {heroSection.content.name || "CYBER_DEV"}
                  </span>
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 flex items-center justify-center gap-4"
            >
              <Terminal className="w-5 h-5 text-cyan-400" />
              <p className="text-xl md:text-2xl font-mono text-gray-300">
                <span className="text-pink-500">&gt;</span> {heroSection.content.tagline || "Building the future_"}
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="inline-block w-3 h-6 bg-cyan-400 ml-1"
                />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="mt-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white border-0 font-mono uppercase tracking-wider relative overflow-hidden group"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  {heroSection.content.cta_text || "INITIATE_CONTACT"}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Button>
            </motion.div>

            {/* Decorative lines */}
            <div className="absolute -left-20 top-1/2 w-32 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
            <div className="absolute -right-20 top-1/2 w-32 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
          </div>

          {/* Scanline effect */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)',
          }} />
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section className="relative py-32 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500" />
              <span className="font-mono text-cyan-400 text-sm uppercase tracking-widest">&lt;ABOUT_ME&gt;</span>
              <p className="mt-6 text-xl md:text-2xl leading-relaxed text-gray-300">
                {aboutSection.content.bio}
              </p>
              <span className="font-mono text-cyan-400 text-sm uppercase tracking-widest mt-4 block">&lt;/ABOUT_ME&gt;</span>
            </motion.div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                EXPERIENCE_LOG
              </h2>
            </motion.div>

            <div className="space-y-8">
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative bg-[#1a0a2e]/80 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500/60 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                      <h3 className="text-2xl font-bold text-white">{item.role}</h3>
                      <span className="font-mono text-sm text-cyan-400 bg-cyan-400/10 px-3 py-1 rounded-full">{item.duration}</span>
                    </div>
                    <p className="text-pink-400 font-medium mb-3">{item.company}</p>
                    <p className="text-gray-400">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section className="relative py-32 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                PROJECT_MATRIX
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  <div className="relative bg-[#1a0a2e]/90 border border-cyan-500/30 rounded-xl overflow-hidden hover:border-cyan-400/60 transition-all duration-300">
                    <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-cyan-900/50 flex items-center justify-center relative overflow-hidden">
                      <Code2 className="w-16 h-16 text-cyan-400/50" />
                      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20viewBox%3D%220%200%20256%20256%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cfilter%20id%3D%22noise%22%3E%3CfeTurbulence%20type%3D%22fractalNoise%22%20baseFrequency%3D%220.9%22%20numOctaves%3D%224%22%20stitchTiles%3D%22stitch%22%2F%3E%3C%2Ffilter%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20filter%3D%22url(%23noise)%22%2F%3E%3C%2Fsvg%3E')] opacity-10" />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                      <p className="text-gray-400 mb-4 text-sm">{item.description}</p>
                      {item.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {item.tags.map((tag: string, i: number) => (
                            <span key={i} className="text-xs font-mono text-purple-400 bg-purple-400/10 px-2 py-1 rounded">{tag}</span>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-3">
                        {item.link && isSafeUrl(item.link) && (
                          <Button variant="outline" size="sm" className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              DEPLOY
                            </a>
                          </Button>
                        )}
                        {item.github && isSafeUrl(item.github) && (
                          <Button variant="outline" size="sm" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10" asChild>
                            <a href={item.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              SOURCE
                            </a>
                          </Button>
                        )}
                      </div>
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
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
                VISUAL_DATA
              </h2>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallerySection.content.images.map((image: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative aspect-square overflow-hidden rounded-lg border border-purple-500/30 group"
                >
                  {isSafeImageUrl(image.url) && (
                    <img src={image.url} alt={image.caption || ""} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  {image.caption && (
                    <p className="absolute bottom-4 left-4 right-4 text-sm text-white font-mono opacity-0 group-hover:opacity-100 transition-opacity">{image.caption}</p>
                  )}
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
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                PERSONAL_DATA
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hobbiesSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1a0a2e]/80 border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500/60 transition-colors"
                >
                  <span className="text-3xl mb-3 block">{item.icon || "🎮"}</span>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-cyan-400 mb-2">{item.category}</p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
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
            <div className="space-y-12">
              {quotesSection.content.quotes.map((quote: any, index: number) => (
                <motion.blockquote
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative pl-8 border-l-4 border-gradient-to-b from-purple-500 to-pink-500"
                  style={{ borderImage: 'linear-gradient(to bottom, #a855f7, #ec4899) 1' }}
                >
                  <p className="text-2xl md:text-3xl font-light text-gray-300 italic">"{quote.text}"</p>
                  {quote.author && <cite className="mt-4 block text-cyan-400 font-mono not-italic">— {quote.author}</cite>}
                </motion.blockquote>
              ))}
            </div>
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
          themeColors={{ primary: "#00ffff" }}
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
              className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent mb-12"
            >
              GIT_LOG
            </motion.h2>
            <GitHubContributionGraph 
              username={githubSection.content.username} 
              themeMode={themeMode} 
              gradient={gradient || { from: "#00ffff", to: "#ff00ff" }} 
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      {contactSection && (
        <section id="contact" className="relative py-32 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-8">
                ESTABLISH_CONNECTION
              </h2>
              <p className="text-gray-400 font-mono mb-12">&gt; Ready to build something amazing? Let's connect_</p>

              <div className="flex flex-wrap justify-center gap-4">
                {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-mono" asChild>
                    <a href={`mailto:${contactSection.content.email}`}>
                      <Mail className="w-4 h-4 mr-2" />
                      EMAIL
                    </a>
                  </Button>
                )}
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <Button variant="outline" className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 font-mono" asChild>
                    <a href={contactSection.content.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      GITHUB
                    </a>
                  </Button>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <Button variant="outline" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10 font-mono" asChild>
                    <a href={contactSection.content.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4 mr-2" />
                      LINKEDIN
                    </a>
                  </Button>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <Button variant="outline" className="border-pink-500/50 text-pink-400 hover:bg-pink-500/10 font-mono" asChild>
                    <a href={contactSection.content.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="w-4 h-4 mr-2" />
                      TWITTER
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative py-8 px-4 border-t border-purple-500/30">
        <div className="text-center font-mono text-sm text-gray-500">
          <span className="text-cyan-400">&lt;/</span>
          portfolio
          <span className="text-pink-400">&gt;</span>
        </div>
      </footer>

      {/* Cyberpunk specific styles */}
      <style>{`
        @keyframes grid-move {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
      `}</style>
    </div>
  );
};

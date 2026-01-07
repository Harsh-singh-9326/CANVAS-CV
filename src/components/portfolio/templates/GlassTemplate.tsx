import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, ArrowUpRight, Sparkles } from "lucide-react";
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

interface GlassTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const GlassTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: GlassTemplateProps) => {
  const heroSection = sections.find(s => s.section_type === "hero");
  const aboutSection = sections.find(s => s.section_type === "about");
  const experienceSection = sections.find(s => s.section_type === "experience");
  const projectsSection = sections.find(s => s.section_type === "projects");
  const skillsSection = sections.find(s => s.section_type === "skills");
  const contactSection = sections.find(s => s.section_type === "contact");
  const favoritesSection = sections.find(s => s.section_type === "favorites");
  const githubSection = sections.find(s => s.section_type === "github");

  const isDark = themeMode === "dark";
  
  const gradientFrom = gradient?.from || "#0f172a";
  const gradientTo = gradient?.to || "#1e1b4b";
  
  const glassBg = isDark ? "bg-white/5 backdrop-blur-xl" : "bg-black/5 backdrop-blur-xl";
  const glassBorder = isDark ? "border-white/10" : "border-black/10";
  const textPrimary = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-300" : "text-gray-600";
  const textMuted = isDark ? "text-gray-500" : "text-gray-400";

  return (
    <div 
      className={`min-h-screen ${textPrimary} relative`}
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`
      }}
    >
      {/* Animated background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-32 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 100, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -80, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 ${glassBg} ${glassBorder} border rounded-full px-8 py-3`}>
        <div className="flex items-center gap-8 text-sm">
          <a href="#home" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Home</a>
          <a href="#about" className={`${textSecondary} hover:${textPrimary} transition-colors`}>About</a>
          <a href="#work" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Work</a>
          <a href="#contact" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      {heroSection && (
        <section id="home" className="min-h-screen flex items-center justify-center px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center max-w-4xl"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className={`inline-flex items-center gap-2 ${glassBg} ${glassBorder} border px-6 py-3 rounded-full mb-8`}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm">Available for freelance work</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
              <span className="block">Hi, I'm</span>
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {heroSection.content.name || "Your Name"}
              </span>
            </h1>

            <p className={`text-xl md:text-2xl ${textSecondary} max-w-2xl mx-auto mb-12`}>
              {heroSection.content.tagline || "Creative Developer & Designer crafting digital experiences"}
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className={`${glassBg} ${glassBorder} border hover:bg-white/10 text-white rounded-full px-8`}
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View My Work
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-full px-8 border-0"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {heroSection.content.cta_text || "Let's Talk"}
              </Button>
            </div>
          </motion.div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section id="about" className="py-32 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${glassBg} ${glassBorder} border rounded-3xl p-12 md:p-16`}
            >
              <div className="grid md:grid-cols-3 gap-12">
                <div>
                  <span className={`text-sm tracking-[0.3em] ${textMuted} uppercase`}>About Me</span>
                </div>
                <div className="md:col-span-2">
                  <p className={`text-xl md:text-2xl font-light leading-relaxed ${textSecondary}`}>
                    {aboutSection.content.bio}
                  </p>
                </div>
              </div>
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
        <section id="work" className="py-32 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className={`text-sm tracking-[0.3em] ${textMuted} uppercase`}>Selected Work</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">Featured Projects</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${glassBg} ${glassBorder} border rounded-3xl overflow-hidden group`}
                >
                  <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-cyan-500/20 relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-20">{index % 2 === 0 ? "◆" : "◇"}</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <div className="flex gap-3">
                        {item.link && isSafeUrl(item.link) && (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        )}
                        {item.github && isSafeUrl(item.github) && (
                          <a href={item.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <Github className="w-5 h-5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3">{item.name}</h3>
                    <p className={`${textSecondary} mb-4`}>{item.description}</p>
                    {item.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag: string, i: number) => (
                          <span key={i} className={`text-xs px-3 py-1 ${glassBg} ${glassBorder} border rounded-full`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className={`text-sm tracking-[0.3em] ${textMuted} uppercase`}>Journey</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4">Experience</h2>
            </motion.div>

            <div className="space-y-0 relative">
              <div className={`absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-pink-500`} />
              
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20 pb-12"
                >
                  <div className={`absolute left-6 top-2 w-5 h-5 rounded-full ${glassBg} ${glassBorder} border`} />
                  <div className={`${glassBg} ${glassBorder} border rounded-2xl p-6`}>
                    <span className={`text-sm ${textMuted}`}>{item.duration}</span>
                    <h3 className="text-xl font-bold mt-2">{item.role}</h3>
                    <p className="text-purple-400 mt-1">{item.company}</p>
                    <p className={`${textSecondary} mt-3`}>{item.description}</p>
                  </div>
                </motion.div>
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
          themeColors={{ primary: "#a855f7" }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="py-32 px-6 relative z-10">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`${glassBg} ${glassBorder} border rounded-3xl p-8`}
            >
              <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                GitHub Activity
              </h2>
              <GitHubContributionGraph 
                username={githubSection.content.username} 
                themeMode={themeMode} 
                gradient={gradient} 
              />
            </motion.div>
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
              className={`${glassBg} ${glassBorder} border rounded-3xl p-12 md:p-16`}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Let's Create Something
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"> Amazing</span>
              </h2>
              <p className={`${textSecondary} text-lg mb-10 max-w-xl mx-auto`}>
                Have a project in mind? I'd love to hear about it. Let's discuss how we can work together.
              </p>

              {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                <a
                  href={`mailto:${contactSection.content.email}`}
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-4 rounded-full font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25"
                >
                  <Mail className="w-5 h-5" />
                  Get in Touch
                </a>
              )}

              <div className="flex justify-center gap-4 mt-10">
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <a
                    href={contactSection.content.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${glassBg} ${glassBorder} border rounded-full flex items-center justify-center ${textSecondary} hover:text-white hover:border-white/30 transition-all`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <a
                    href={contactSection.content.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${glassBg} ${glassBorder} border rounded-full flex items-center justify-center ${textSecondary} hover:text-white hover:border-white/30 transition-all`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <a
                    href={contactSection.content.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 ${glassBg} ${glassBorder} border rounded-full flex items-center justify-center ${textSecondary} hover:text-white hover:border-white/30 transition-all`}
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
      <footer className={`py-8 px-6 ${glassBg} ${glassBorder} border-t relative z-10`}>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className={textMuted}>© {new Date().getFullYear()} All rights reserved</span>
          <span className={textMuted}>Built with ❤️</span>
        </div>
      </footer>
    </div>
  );
};

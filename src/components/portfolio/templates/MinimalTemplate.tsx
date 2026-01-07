import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, ArrowUpRight } from "lucide-react";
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

interface MinimalTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const MinimalTemplate = ({ sections, themeMode = "light", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: MinimalTemplateProps) => {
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

  const isDark = themeMode === "dark";
  const gradientFrom = gradient?.from || (isDark ? "#1a1a1a" : "#fafafa");
  const gradientTo = gradient?.to || (isDark ? "#0a0a0a" : "#ffffff");

  const bgColor = isDark ? "#1a1a1a" : "#fafafa";
  const textColor = isDark ? "#fafafa" : "#1a1a1a";
  const mutedText = isDark ? "#a0a0a0" : "#666666";
  const borderColor = isDark ? "#333333" : "#e5e5e5";

  return (
    <div 
      className="min-h-screen"
      style={{ 
        background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})`,
        color: textColor
      }}
    >
      {/* Hero Section */}
      {heroSection && (
        <section className="min-h-screen flex items-center px-8 md:px-16 lg:px-24">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase mb-8 block">Portfolio</span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight leading-none mb-8">
                {heroSection.content.name || "Your Name"}
              </h1>
              <p className="text-xl md:text-2xl text-gray-500 font-light max-w-xl leading-relaxed">
                {heroSection.content.tagline || "Designer & Developer"}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-16"
            >
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase hover:text-gray-600 transition-colors"
              >
                {heroSection.content.cta_text || "Get in touch"}
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">About</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2"
            >
              <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-700">
                {aboutSection.content.bio}
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">Experience</span>
            </motion.div>

            <div className="space-y-0">
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="py-8 border-b border-gray-200 grid md:grid-cols-4 gap-8 group hover:bg-gray-50 -mx-8 px-8 transition-colors"
                >
                  <div className="text-sm text-gray-400">{item.duration}</div>
                  <div className="md:col-span-3">
                    <h3 className="text-xl font-medium mb-1">{item.role}</h3>
                    <p className="text-gray-500 mb-4">{item.company}</p>
                    <p className="text-gray-600 font-light">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">Selected Work</span>
            </motion.div>

            <div className="space-y-24">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="aspect-[16/9] bg-gray-100 mb-8 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-100 flex items-center justify-center">
                      <span className="text-6xl opacity-20">→</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-medium mb-2">{item.name}</h3>
                      <p className="text-gray-500 max-w-xl">{item.description}</p>
                      {item.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-3 mt-4">
                          {item.tags.map((tag: string, i: number) => (
                            <span key={i} className="text-xs tracking-wider text-gray-400 uppercase">{tag}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-4">
                      {item.link && isSafeUrl(item.link) && (
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm hover:text-gray-600 transition-colors">
                          View <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {item.github && isSafeUrl(item.github) && (
                        <a href={item.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-gray-600 transition-colors">
                          Code <ArrowUpRight className="w-4 h-4" />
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

      {/* Skills Section */}
      {skillsSection && skillsSection.content.items?.length > 0 && (
        <SkillsSection items={skillsSection.content.items} themeMode={themeMode} gradient={gradient} />
      )}

      {/* Gallery Section */}
      {gallerySection && gallerySection.content.images?.length > 0 && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-20"
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">Gallery</span>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallerySection.content.images.map((image: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="aspect-square bg-gray-100 overflow-hidden"
                >
                  {isSafeImageUrl(image.url) && (
                    <img src={image.url} alt={image.caption || ""} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hobbies Section */}
      {hobbiesSection && hobbiesSection.content.items?.length > 0 && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">Interests</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 space-y-8"
            >
              {hobbiesSection.content.items.map((item: any, index: number) => (
                <div key={index} className="border-b border-gray-200 pb-8 last:border-0">
                  <div className="flex items-start gap-4">
                    <span className="text-2xl">{item.icon || "•"}</span>
                    <div>
                      <h3 className="font-medium mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400 mb-2">{item.category}</p>
                      <p className="text-gray-600 font-light">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Quotes Section */}
      {quotesSection && quotesSection.content.quotes?.length > 0 && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-200 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            {quotesSection.content.quotes.map((quote: any, index: number) => (
              <motion.blockquote
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-16 last:mb-0"
              >
                <p className="text-3xl md:text-4xl font-light leading-relaxed text-gray-800 mb-6">
                  "{quote.text}"
                </p>
                {quote.author && (
                  <cite className="text-sm tracking-wider text-gray-400 uppercase not-italic">— {quote.author}</cite>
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
          themeColors={{ primary: "#1a1a1a" }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="py-32 px-8 md:px-16 lg:px-24 border-t" style={{ borderColor }}>
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-sm tracking-[0.3em] text-gray-400 uppercase">GitHub Activity</span>
            </motion.div>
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
        <section id="contact" className="py-32 px-8 md:px-16 lg:px-24" style={{ borderTop: `1px solid ${borderColor}` }}>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-light mb-8">Let's work together</h2>
              <p className="text-gray-500 text-lg font-light mb-8">
                Have a project in mind? I'd love to hear about it.
              </p>
              {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                <a href={`mailto:${contactSection.content.email}`} className="block group mb-6">
                  <span className="text-sm tracking-wider text-gray-400 uppercase block mb-2">Email</span>
                  <span className="text-xl group-hover:text-gray-600 transition-colors">{contactSection.content.email}</span>
                </a>
              )}
              <div className="flex gap-6 pt-4">
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <a href={contactSection.content.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors">
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <a href={contactSection.content.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <a href={contactSection.content.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-black transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <ContactForm
                portfolioOwnerEmail={portfolioOwnerEmail}
                portfolioTitle={portfolioTitle}
                portfolioSlug={portfolioSlug}
              />
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-8 md:px-16 lg:px-24 border-t border-gray-200">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-sm text-gray-400">
          <span>© {new Date().getFullYear()}</span>
          <span>Portfolio</span>
        </div>
      </footer>
    </div>
  );
};

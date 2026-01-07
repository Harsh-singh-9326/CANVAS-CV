import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, Heart, Sparkles, Star } from "lucide-react";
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

interface AnimeTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const AnimeTemplate = ({ sections, themeMode = "light", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: AnimeTemplateProps) => {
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

  const gradientFrom = gradient?.from || "#fff0f5";
  const gradientTo = gradient?.to || "#f0f0ff";

  // Floating sparkles
  const FloatingSparkles = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          initial={{
            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            opacity: 0,
          }}
          animate={{
            y: [null, -200],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: [0, 180],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        >
          {["✨", "🌸", "⭐", "💖", "🌟"][Math.floor(Math.random() * 5)]}
        </motion.div>
      ))}
    </div>
  );

  return (
    <div 
      className="min-h-screen overflow-hidden"
      style={{ background: `linear-gradient(180deg, ${gradientFrom}, ${gradientTo})` }}
    >
      <FloatingSparkles />

      {/* Decorative clouds */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-20 left-10 text-8xl opacity-20"
        >
          ☁️
        </motion.div>
        <motion.div
          animate={{ x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-40 right-20 text-6xl opacity-20"
        >
          ☁️
        </motion.div>
      </div>

      {/* Hero Section */}
      {heroSection && (
        <section className="relative min-h-screen flex items-center justify-center px-4">
          <div className="text-center relative z-10 max-w-3xl">
            {/* Decorative frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative inline-block"
            >
              <div className="absolute -inset-8 border-4 border-pink-300 rounded-3xl transform rotate-2" />
              <div className="absolute -inset-8 border-4 border-purple-300 rounded-3xl transform -rotate-2" />
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold relative"
              >
                <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                  {heroSection.content.name || "Kawaii Dev ✨"}
                </span>
              </motion.h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-8 text-xl md:text-2xl text-purple-600 font-medium flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-pink-400" />
              {heroSection.content.tagline || "Creating magical experiences ~"}
              <Sparkles className="w-5 h-5 text-pink-400" />
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-12"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white rounded-full px-8 shadow-lg shadow-pink-200 hover:shadow-pink-300 transition-all"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Heart className="w-4 h-4 mr-2" />
                {heroSection.content.cta_text || "Let's be friends! ♡"}
              </Button>
            </motion.div>

            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-20 -left-20 text-6xl opacity-50"
            >
              🌸
            </motion.div>
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 text-4xl opacity-50"
            >
              ⭐
            </motion.div>
          </div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && aboutSection.content.bio && (
        <section className="relative py-24 px-4">
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl shadow-purple-100 border-2 border-pink-200"
            >
              <div className="absolute -top-6 left-8 bg-gradient-to-r from-pink-400 to-purple-400 text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2">
                <Star className="w-4 h-4" />
                About Me
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mt-4">
                {aboutSection.content.bio}
              </p>
              <div className="absolute -bottom-4 right-8 text-3xl">🐱</div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className="relative py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
            >
              ✨ My Journey ✨
            </motion.h2>

            <div className="space-y-8 relative">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-pink-300 via-purple-300 to-blue-300 rounded-full hidden md:block" />

              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative md:pl-20"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full hidden md:block">
                    <div className="absolute inset-1 bg-white rounded-full" />
                  </div>

                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg shadow-purple-100 border border-pink-100 hover:shadow-xl transition-shadow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                      <h3 className="text-xl font-bold text-purple-700">{item.role}</h3>
                      <span className="text-sm text-pink-500 bg-pink-50 px-3 py-1 rounded-full inline-flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-purple-500 font-medium mb-2">{item.company}</p>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Projects Section */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section className="relative py-24 px-4 bg-white/50">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent"
            >
              🌟 My Creations 🌟
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-purple-100 border-2 border-transparent hover:border-pink-300 transition-all hover:-translate-y-2">
                    <div className="aspect-video bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center relative overflow-hidden">
                      <span className="text-6xl group-hover:scale-110 transition-transform">🎮</span>
                      {/* Decorative pattern */}
                      <div className="absolute inset-0 opacity-10" style={{
                        backgroundImage: 'radial-gradient(circle, rgba(236,72,153,0.3) 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                      }} />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-purple-700 mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                      {item.tags?.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {item.tags.map((tag: string, i: number) => (
                            <span key={i} className="text-xs font-medium text-pink-600 bg-pink-50 px-3 py-1 rounded-full">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <div className="flex gap-3">
                        {item.link && isSafeUrl(item.link) && (
                          <Button variant="outline" size="sm" className="rounded-full border-pink-300 text-pink-600 hover:bg-pink-50" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              View ♡
                            </a>
                          </Button>
                        )}
                        {item.github && isSafeUrl(item.github) && (
                          <Button variant="outline" size="sm" className="rounded-full border-purple-300 text-purple-600 hover:bg-purple-50" asChild>
                            <a href={item.github} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              Code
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
        <section className="relative py-24 px-4 bg-white/50">
          <div className="max-w-5xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
            >
              📸 Photo Album 📸
            </motion.h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallerySection.content.images.map((image: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, rotate: index % 2 === 0 ? -5 : 5 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative aspect-square overflow-hidden rounded-2xl shadow-lg shadow-purple-100 border-4 border-white group hover:scale-105 transition-transform"
                >
                  {isSafeImageUrl(image.url) && (
                    <img src={image.url} alt={image.caption || ""} className="w-full h-full object-cover" />
                  )}
                  {image.caption && (
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-white text-sm">{image.caption}</p>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 text-xl">📌</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Hobbies Section */}
      {hobbiesSection && hobbiesSection.content.items?.length > 0 && (
        <section className="relative py-24 px-4">
          <div className="max-w-4xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent"
            >
              💖 Things I Love 💖
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hobbiesSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg shadow-pink-100 border border-pink-200 text-center hover:shadow-xl transition-all"
                >
                  <span className="text-5xl mb-4 block">{item.icon || "🌸"}</span>
                  <h3 className="text-lg font-bold text-purple-700 mb-1">{item.title}</h3>
                  <p className="text-sm text-pink-500 mb-2">{item.category}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quotes Section */}
      {quotesSection && quotesSection.content.quotes?.length > 0 && (
        <section className="relative py-24 px-4 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100">
          <div className="max-w-3xl mx-auto">
            <div className="space-y-12">
              {quotesSection.content.quotes.map((quote: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg"
                >
                  <span className="absolute -top-4 -left-4 text-5xl">💬</span>
                  <p className="text-2xl text-purple-700 font-medium italic leading-relaxed">"{quote.text}"</p>
                  {quote.author && (
                    <p className="mt-4 text-pink-500 font-medium flex items-center gap-2">
                      <Heart className="w-4 h-4" />
                      {quote.author}
                    </p>
                  )}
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
          themeColors={{ primary: "#ec4899" }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className="relative py-24 px-4 bg-gradient-to-r from-pink-50 to-purple-50">
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent"
            >
              ✨ My Coding Journey ✨
            </motion.h2>
            <GitHubContributionGraph 
              username={githubSection.content.username} 
              themeMode={themeMode} 
              gradient={gradient || { from: "#ec4899", to: "#8b5cf6" }} 
            />
          </div>
        </section>
      )}

      {/* Contact Section */}
      {contactSection && (
        <section id="contact" className="relative py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-xl shadow-purple-100 border-2 border-pink-200"
            >
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-6">
                Let's Chat! 💌
              </h2>
              <p className="text-purple-600 mb-10">I'd love to hear from you ~</p>

              <div className="flex flex-wrap justify-center gap-4">
                {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                  <Button className="bg-gradient-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 rounded-full" asChild>
                    <a href={`mailto:${contactSection.content.email}`}>
                      <Mail className="w-4 h-4 mr-2" />
                      Email ♡
                    </a>
                  </Button>
                )}
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <Button variant="outline" className="rounded-full border-pink-300 text-pink-600 hover:bg-pink-50" asChild>
                    <a href={contactSection.content.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </a>
                  </Button>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <Button variant="outline" className="rounded-full border-purple-300 text-purple-600 hover:bg-purple-50" asChild>
                    <a href={contactSection.content.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-4 h-4 mr-2" />
                      LinkedIn
                    </a>
                  </Button>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <Button variant="outline" className="rounded-full border-blue-300 text-blue-600 hover:bg-blue-50" asChild>
                    <a href={contactSection.content.twitter} target="_blank" rel="noopener noreferrer">
                      <Twitter className="w-4 h-4 mr-2" />
                      Twitter
                    </a>
                  </Button>
                )}
              </div>

              <div className="absolute -bottom-6 right-8 text-4xl">🌸</div>
              <div className="absolute -top-6 left-8 text-4xl">✨</div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="relative py-8 px-4 bg-white/50">
        <div className="text-center text-purple-500 font-medium">
          Made with 💖 and ✨
        </div>
      </footer>
    </div>
  );
};

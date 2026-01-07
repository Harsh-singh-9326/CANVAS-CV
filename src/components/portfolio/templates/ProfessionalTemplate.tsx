import { motion } from "framer-motion";
import { ExternalLink, Github, Linkedin, Twitter, Mail, ArrowUpRight, Award, Briefcase, Palette, Video, Globe, Image } from "lucide-react";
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

interface ProfessionalTemplateProps {
  sections: Section[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
  blogPosts?: BlogPost[];
  portfolioSlug?: string;
  portfolioTitle?: string;
  portfolioOwnerEmail?: string;
}

export const ProfessionalTemplate = ({ sections, themeMode = "dark", gradient, blogPosts = [], portfolioSlug = "", portfolioTitle = "Portfolio", portfolioOwnerEmail }: ProfessionalTemplateProps) => {
  const heroSection = sections.find(s => s.section_type === "hero");
  const aboutSection = sections.find(s => s.section_type === "about");
  const experienceSection = sections.find(s => s.section_type === "experience");
  const projectsSection = sections.find(s => s.section_type === "projects");
  const skillsSection = sections.find(s => s.section_type === "skills");
  const contactSection = sections.find(s => s.section_type === "contact");
  const certificationsSection = sections.find(s => s.section_type === "certifications");
  const favoritesSection = sections.find(s => s.section_type === "favorites");
  const githubSection = sections.find(s => s.section_type === "github");

  const isDark = themeMode === "dark";
  
  const gradientFrom = gradient?.from || (isDark ? "#1a1a2e" : "#f0f4ff");
  const gradientTo = gradient?.to || (isDark ? "#16213e" : "#e8f0fe");
  
  const bgPrimary = isDark ? "bg-[#0f0f1a]" : "bg-white";
  const bgSecondary = isDark ? "bg-[#1a1a2e]" : "bg-gray-50";
  const textPrimary = isDark ? "text-white" : "text-gray-900";
  const textSecondary = isDark ? "text-gray-400" : "text-gray-600";
  const textMuted = isDark ? "text-gray-500" : "text-gray-400";
  const borderColor = isDark ? "border-gray-800" : "border-gray-200";
  const cardBg = isDark ? "bg-[#1e1e30]" : "bg-white";
  const accentColor = isDark ? "text-purple-400" : "text-purple-600";
  const accentBg = isDark ? "bg-purple-500/10" : "bg-purple-100";

  // Service icons mapping
  const serviceIcons: Record<string, any> = {
    "UI/UX": Palette,
    "Graphic": Image,
    "Video": Video,
    "Web": Globe,
    "App": Briefcase,
    default: Briefcase
  };

  const getServiceIcon = (name: string) => {
    const key = Object.keys(serviceIcons).find(k => name.toLowerCase().includes(k.toLowerCase()));
    return serviceIcons[key || "default"];
  };

  return (
    <div className={`min-h-screen ${bgPrimary} ${textPrimary}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 ${bgPrimary}/90 backdrop-blur-sm ${borderColor} border-b`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-bold text-xl tracking-tight"
          >
            PORTFOLIOLOGY
          </motion.span>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#home" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Home</a>
            <a href="#portfolio" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Portfolio</a>
            <a href="#services" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Services</a>
            <a href="#contact" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Contact</a>
          </div>
          <Button 
            size="sm" 
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0"
          >
            Let's Talk
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      {heroSection && (
        <section 
          id="home"
          className="min-h-screen flex items-center pt-20 px-6 md:px-12 lg:px-24 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`
          }}
        >
          {/* Decorative elements */}
          <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />
          
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className={`inline-block px-4 py-2 ${accentBg} ${accentColor} text-sm font-medium rounded-full mb-6`}>
                👋 Welcome to my portfolio
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                HEY, I'M{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  {heroSection.content.name || "John Doe"}
                </span>
                , A Creative{" "}
                <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  {heroSection.content.tagline || "UI/UX DESIGNER"}
                </span>
              </h1>
              <p className={`text-lg ${textSecondary} max-w-xl mb-8 leading-relaxed`}>
                {aboutSection?.content.bio || "Hello, I'm a passionate designer with experience in creating stunning websites and apps. I've improved many digital products on my own."}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 gap-2"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  {heroSection.content.cta_text || "Get in Touch"}
                  <ArrowUpRight className="w-4 h-4" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className={`${borderColor} ${textPrimary} hover:bg-white/10`}
                  onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View Portfolio
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-20 blur-2xl animate-pulse" />
                <div className={`absolute inset-4 ${cardBg} rounded-full flex items-center justify-center`}>
                  <span className="text-8xl">👤</span>
                </div>
                {/* Floating skill badges */}
                <motion.div 
                  className={`absolute -top-4 right-8 ${cardBg} px-4 py-2 rounded-lg shadow-xl`}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <span className="text-sm font-medium">🎨 UI/UX Designer</span>
                </motion.div>
                <motion.div 
                  className={`absolute bottom-8 -left-4 ${cardBg} px-4 py-2 rounded-lg shadow-xl`}
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <span className="text-sm font-medium">📱 Social Media</span>
                </motion.div>
                <motion.div 
                  className={`absolute bottom-0 right-4 ${cardBg} px-4 py-2 rounded-lg shadow-xl`}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                >
                  <span className="text-sm font-medium">🎬 Video Editing</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* About Section */}
      {aboutSection && (
        <section className={`py-24 px-6 md:px-12 lg:px-24 ${bgSecondary}`}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                About <span className={accentColor}>Me.</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: "🎨", title: "UI/UX Designer", desc: "Creating beautiful interfaces" },
                { icon: "📱", title: "Social Media", desc: "Engaging content creation" },
                { icon: "🖼️", title: "Graphic Design", desc: "Visual storytelling" },
                { icon: "🎬", title: "Video Editing", desc: "Compelling video content" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${cardBg} p-6 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group`}
                >
                  <span className="text-4xl mb-4 block group-hover:scale-110 transition-transform">{item.icon}</span>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className={textSecondary}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services Section */}
      {skillsSection && skillsSection.content.items?.length > 0 && (
        <section id="services" className={`py-24 px-6 md:px-12 lg:px-24 ${bgPrimary}`}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Services
              </h2>
              <p className={`${textSecondary} max-w-xl mx-auto`}>
                Here are the services I offer to you.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skillsSection.content.items.slice(0, 6).map((item: any, index: number) => {
                const IconComponent = getServiceIcon(item.name);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`${cardBg} p-8 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 group border ${borderColor}`}
                  >
                    <div className={`w-14 h-14 ${accentBg} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <IconComponent className={`w-7 h-7 ${accentColor}`} />
                    </div>
                    <h3 className="font-bold text-xl mb-3">{item.name}</h3>
                    <p className={textSecondary}>
                      Professional {item.name.toLowerCase()} services tailored to your needs.
                    </p>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <Button variant="outline" className={`${borderColor} ${textPrimary} hover:bg-white/10`}>
                View All Services
              </Button>
            </motion.div>
          </div>
        </section>
      )}

      {/* Portfolio Section */}
      {projectsSection && projectsSection.content.items?.length > 0 && (
        <section id="portfolio" className={`py-24 px-6 md:px-12 lg:px-24 ${bgSecondary}`}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Portfolio
              </h2>
              <p className={`${textSecondary} max-w-xl mx-auto`}>
                Click the cards to view portfolios in the related category.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {projectsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${cardBg} rounded-2xl overflow-hidden group cursor-pointer hover:shadow-2xl transition-all`}
                >
                  <div className="aspect-video bg-gradient-to-br from-purple-500/20 to-pink-500/20 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-30">🎨</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <div className="flex gap-3">
                        {item.link && isSafeUrl(item.link) && (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <ExternalLink className="w-5 h-5 text-white" />
                          </a>
                        )}
                        {item.github && isSafeUrl(item.github) && (
                          <a href={item.github} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                            <Github className="w-5 h-5 text-white" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-xl mb-2">{item.name}</h3>
                    <p className={`${textSecondary} mb-4 line-clamp-2`}>{item.description}</p>
                    {item.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag: string, i: number) => (
                          <span key={i} className={`text-xs px-3 py-1 ${accentBg} ${accentColor} rounded-full`}>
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

      {/* Certifications Section */}
      {certificationsSection && certificationsSection.content.items?.length > 0 && (
        <section className={`py-24 px-6 md:px-12 lg:px-24 ${bgPrimary}`}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Certificates
              </h2>
              <p className={`${textSecondary} max-w-xl mx-auto`}>
                Here are the certificates I have earned.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {certificationsSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${cardBg} p-8 rounded-2xl text-center hover:shadow-xl transition-all hover:-translate-y-1 border ${borderColor}`}
                >
                  <div className={`w-16 h-16 ${accentBg} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <Award className={`w-8 h-8 ${accentColor}`} />
                  </div>
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <p className={`${textMuted} text-sm mt-2`}>{item.issuer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {experienceSection && experienceSection.content.items?.length > 0 && (
        <section className={`py-24 px-6 md:px-12 lg:px-24 ${bgSecondary}`}>
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Experience
              </h2>
            </motion.div>

            <div className="space-y-6">
              {experienceSection.content.items.map((item: any, index: number) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`${cardBg} p-6 rounded-2xl border-l-4 border-purple-500`}
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <h3 className="font-bold text-xl">{item.role}</h3>
                      <p className={accentColor}>{item.company}</p>
                      <p className={`${textSecondary} mt-2`}>{item.description}</p>
                    </div>
                    <span className={`${textMuted} text-sm whitespace-nowrap`}>{item.duration}</span>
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
          themeColors={{ primary: isDark ? "#60a5fa" : "#3b82f6" }}
        />
      )}

      {/* GitHub Contribution Graph */}
      {githubSection?.is_enabled && githubSection.content.username && (
        <section className={`py-24 px-6 md:px-12 lg:px-24 ${bgSecondary}`}>
          <div className="max-w-6xl mx-auto">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`text-3xl font-bold mb-12 ${textPrimary}`}
            >
              GitHub Activity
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
        <section 
          id="contact" 
          className="py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`
          }}
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Let's Work Together
              </h2>
              <p className={`${textSecondary} mb-8 max-w-xl mx-auto`}>
                Have a project in mind? I'd love to hear from you.
              </p>

              {contactSection.content.email && isSafeEmail(contactSection.content.email) && (
                <a 
                  href={`mailto:${contactSection.content.email}`}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-medium transition-all hover:shadow-lg hover:shadow-purple-500/25"
                >
                  <Mail className="w-5 h-5" />
                  {contactSection.content.email}
                </a>
              )}

              <div className="flex justify-center gap-4 mt-8">
                {contactSection.content.github && isSafeUrl(contactSection.content.github) && (
                  <a 
                    href={contactSection.content.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`w-12 h-12 ${cardBg} rounded-full flex items-center justify-center ${textSecondary} hover:${textPrimary} hover:shadow-lg transition-all`}
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.linkedin && isSafeUrl(contactSection.content.linkedin) && (
                  <a 
                    href={contactSection.content.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`w-12 h-12 ${cardBg} rounded-full flex items-center justify-center ${textSecondary} hover:${textPrimary} hover:shadow-lg transition-all`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
                {contactSection.content.twitter && isSafeUrl(contactSection.content.twitter) && (
                  <a 
                    href={contactSection.content.twitter} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={`w-12 h-12 ${cardBg} rounded-full flex items-center justify-center ${textSecondary} hover:${textPrimary} hover:shadow-lg transition-all`}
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
      <footer className={`py-8 px-6 md:px-12 lg:px-24 ${bgPrimary} border-t ${borderColor}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-bold text-xl">PORTFOLIOLOGY</span>
          <div className="flex gap-8 text-sm">
            <a href="#home" className={`${textSecondary} hover:${textPrimary} transition-colors`}>HOME</a>
            <a href="#portfolio" className={`${textSecondary} hover:${textPrimary} transition-colors`}>WORK</a>
            <a href="#contact" className={`${textSecondary} hover:${textPrimary} transition-colors`}>Contact Us</a>
            <a href="#" className={`${textSecondary} hover:${textPrimary} transition-colors`}>BLOG</a>
            <a href="#" className={`${textSecondary} hover:${textPrimary} transition-colors`}>ABOUT</a>
          </div>
          <span className={textMuted}>© {new Date().getFullYear()} All rights reserved</span>
        </div>
      </footer>
    </div>
  );
};

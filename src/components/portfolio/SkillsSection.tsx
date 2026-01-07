import { motion } from "framer-motion";
import { Code2, Database, Server, Palette, Cloud, Settings, Sparkles } from "lucide-react";

interface SkillItem {
  name: string;
  level: number;
  category: string;
}

interface SkillsSectionProps {
  items: SkillItem[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
}

// Tech logo URLs from simple-icons CDN (SVG format)
const getSkillLogo = (skillName: string): string | null => {
  const logoMap: Record<string, string> = {
    // Frontend
    "react": "https://cdn.simpleicons.org/react/61DAFB",
    "vue": "https://cdn.simpleicons.org/vuedotjs/4FC08D",
    "vue.js": "https://cdn.simpleicons.org/vuedotjs/4FC08D",
    "angular": "https://cdn.simpleicons.org/angular/DD0031",
    "svelte": "https://cdn.simpleicons.org/svelte/FF3E00",
    "next.js": "https://cdn.simpleicons.org/nextdotjs/white",
    "nextjs": "https://cdn.simpleicons.org/nextdotjs/white",
    "nuxt": "https://cdn.simpleicons.org/nuxtdotjs/00DC82",
    "nuxt.js": "https://cdn.simpleicons.org/nuxtdotjs/00DC82",
    "javascript": "https://cdn.simpleicons.org/javascript/F7DF1E",
    "typescript": "https://cdn.simpleicons.org/typescript/3178C6",
    "html": "https://cdn.simpleicons.org/html5/E34F26",
    "html5": "https://cdn.simpleicons.org/html5/E34F26",
    "css": "https://cdn.simpleicons.org/css3/1572B6",
    "css3": "https://cdn.simpleicons.org/css3/1572B6",
    "sass": "https://cdn.simpleicons.org/sass/CC6699",
    "tailwind": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    "tailwindcss": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    "tailwind css": "https://cdn.simpleicons.org/tailwindcss/06B6D4",
    "bootstrap": "https://cdn.simpleicons.org/bootstrap/7952B3",
    "jquery": "https://cdn.simpleicons.org/jquery/0769AD",
    "redux": "https://cdn.simpleicons.org/redux/764ABC",
    "webpack": "https://cdn.simpleicons.org/webpack/8DD6F9",
    "vite": "https://cdn.simpleicons.org/vite/646CFF",
    "astro": "https://cdn.simpleicons.org/astro/BC52EE",
    "solid": "https://cdn.simpleicons.org/solid/2C4F7C",
    "solidjs": "https://cdn.simpleicons.org/solid/2C4F7C",
    "remix": "https://cdn.simpleicons.org/remix/white",
    "gatsby": "https://cdn.simpleicons.org/gatsby/663399",
    
    // Backend
    "node.js": "https://cdn.simpleicons.org/nodedotjs/339933",
    "nodejs": "https://cdn.simpleicons.org/nodedotjs/339933",
    "node": "https://cdn.simpleicons.org/nodedotjs/339933",
    "express": "https://cdn.simpleicons.org/express/white",
    "express.js": "https://cdn.simpleicons.org/express/white",
    "python": "https://cdn.simpleicons.org/python/3776AB",
    "django": "https://cdn.simpleicons.org/django/092E20",
    "flask": "https://cdn.simpleicons.org/flask/white",
    "fastapi": "https://cdn.simpleicons.org/fastapi/009688",
    "ruby": "https://cdn.simpleicons.org/ruby/CC342D",
    "rails": "https://cdn.simpleicons.org/rubyonrails/CC0000",
    "ruby on rails": "https://cdn.simpleicons.org/rubyonrails/CC0000",
    "php": "https://cdn.simpleicons.org/php/777BB4",
    "laravel": "https://cdn.simpleicons.org/laravel/FF2D20",
    "java": "https://cdn.simpleicons.org/openjdk/white",
    "spring": "https://cdn.simpleicons.org/spring/6DB33F",
    "spring boot": "https://cdn.simpleicons.org/springboot/6DB33F",
    "go": "https://cdn.simpleicons.org/go/00ADD8",
    "golang": "https://cdn.simpleicons.org/go/00ADD8",
    "rust": "https://cdn.simpleicons.org/rust/white",
    "c#": "https://cdn.simpleicons.org/csharp/512BD4",
    "csharp": "https://cdn.simpleicons.org/csharp/512BD4",
    ".net": "https://cdn.simpleicons.org/dotnet/512BD4",
    "dotnet": "https://cdn.simpleicons.org/dotnet/512BD4",
    "graphql": "https://cdn.simpleicons.org/graphql/E10098",
    "nestjs": "https://cdn.simpleicons.org/nestjs/E0234E",
    "deno": "https://cdn.simpleicons.org/deno/white",
    "bun": "https://cdn.simpleicons.org/bun/white",
    "elixir": "https://cdn.simpleicons.org/elixir/4B275F",
    "scala": "https://cdn.simpleicons.org/scala/DC322F",
    "kotlin": "https://cdn.simpleicons.org/kotlin/7F52FF",
    "swift": "https://cdn.simpleicons.org/swift/F05138",
    
    // Database
    "postgresql": "https://cdn.simpleicons.org/postgresql/4169E1",
    "postgres": "https://cdn.simpleicons.org/postgresql/4169E1",
    "mysql": "https://cdn.simpleicons.org/mysql/4479A1",
    "mongodb": "https://cdn.simpleicons.org/mongodb/47A248",
    "redis": "https://cdn.simpleicons.org/redis/DC382D",
    "sqlite": "https://cdn.simpleicons.org/sqlite/003B57",
    "supabase": "https://cdn.simpleicons.org/supabase/3FCF8E",
    "firebase": "https://cdn.simpleicons.org/firebase/FFCA28",
    "dynamodb": "https://cdn.simpleicons.org/amazondynamodb/4053D6",
    "cassandra": "https://cdn.simpleicons.org/apachecassandra/1287B1",
    "elasticsearch": "https://cdn.simpleicons.org/elasticsearch/005571",
    "neo4j": "https://cdn.simpleicons.org/neo4j/4581C3",
    "prisma": "https://cdn.simpleicons.org/prisma/2D3748",
    "drizzle": "https://cdn.simpleicons.org/drizzle/C5F74F",
    "planetscale": "https://cdn.simpleicons.org/planetscale/white",
    
    // DevOps & Cloud
    "docker": "https://cdn.simpleicons.org/docker/2496ED",
    "kubernetes": "https://cdn.simpleicons.org/kubernetes/326CE5",
    "k8s": "https://cdn.simpleicons.org/kubernetes/326CE5",
    "aws": "https://cdn.simpleicons.org/amazonaws/FF9900",
    "amazon web services": "https://cdn.simpleicons.org/amazonaws/FF9900",
    "azure": "https://cdn.simpleicons.org/microsoftazure/0078D4",
    "gcp": "https://cdn.simpleicons.org/googlecloud/4285F4",
    "google cloud": "https://cdn.simpleicons.org/googlecloud/4285F4",
    "vercel": "https://cdn.simpleicons.org/vercel/white",
    "netlify": "https://cdn.simpleicons.org/netlify/00C7B7",
    "heroku": "https://cdn.simpleicons.org/heroku/430098",
    "digitalocean": "https://cdn.simpleicons.org/digitalocean/0080FF",
    "nginx": "https://cdn.simpleicons.org/nginx/009639",
    "apache": "https://cdn.simpleicons.org/apache/D22128",
    "linux": "https://cdn.simpleicons.org/linux/FCC624",
    "ubuntu": "https://cdn.simpleicons.org/ubuntu/E95420",
    "git": "https://cdn.simpleicons.org/git/F05032",
    "github": "https://cdn.simpleicons.org/github/white",
    "gitlab": "https://cdn.simpleicons.org/gitlab/FC6D26",
    "bitbucket": "https://cdn.simpleicons.org/bitbucket/0052CC",
    "jenkins": "https://cdn.simpleicons.org/jenkins/D24939",
    "circleci": "https://cdn.simpleicons.org/circleci/343434",
    "terraform": "https://cdn.simpleicons.org/terraform/7B42BC",
    "ansible": "https://cdn.simpleicons.org/ansible/EE0000",
    "cloudflare": "https://cdn.simpleicons.org/cloudflare/F38020",
    "railway": "https://cdn.simpleicons.org/railway/white",
    "render": "https://cdn.simpleicons.org/render/46E3B7",
    "fly.io": "https://cdn.simpleicons.org/flydotio/8E44EC",
    
    // Design
    "figma": "https://cdn.simpleicons.org/figma/F24E1E",
    "adobe xd": "https://cdn.simpleicons.org/adobexd/FF61F6",
    "sketch": "https://cdn.simpleicons.org/sketch/F7B500",
    "photoshop": "https://cdn.simpleicons.org/adobephotoshop/31A8FF",
    "illustrator": "https://cdn.simpleicons.org/adobeillustrator/FF9A00",
    "after effects": "https://cdn.simpleicons.org/adobeaftereffects/9999FF",
    "premiere pro": "https://cdn.simpleicons.org/adobepremierepro/9999FF",
    "blender": "https://cdn.simpleicons.org/blender/E87D0D",
    "canva": "https://cdn.simpleicons.org/canva/00C4CC",
    "invision": "https://cdn.simpleicons.org/invision/FF3366",
    "zeplin": "https://cdn.simpleicons.org/zeplin/FDBD39",
    "framer": "https://cdn.simpleicons.org/framer/0055FF",
    
    // Mobile
    "react native": "https://cdn.simpleicons.org/react/61DAFB",
    "flutter": "https://cdn.simpleicons.org/flutter/02569B",
    "dart": "https://cdn.simpleicons.org/dart/0175C2",
    "ios": "https://cdn.simpleicons.org/ios/white",
    "android": "https://cdn.simpleicons.org/android/3DDC84",
    "expo": "https://cdn.simpleicons.org/expo/white",
    
    // Testing
    "jest": "https://cdn.simpleicons.org/jest/C21325",
    "cypress": "https://cdn.simpleicons.org/cypress/17202C",
    "playwright": "https://cdn.simpleicons.org/playwright/2EAD33",
    "selenium": "https://cdn.simpleicons.org/selenium/43B02A",
    "vitest": "https://cdn.simpleicons.org/vitest/6E9F18",
    "mocha": "https://cdn.simpleicons.org/mocha/8D6748",
    "storybook": "https://cdn.simpleicons.org/storybook/FF4785",
    
    // AI/ML
    "tensorflow": "https://cdn.simpleicons.org/tensorflow/FF6F00",
    "pytorch": "https://cdn.simpleicons.org/pytorch/EE4C2C",
    "opencv": "https://cdn.simpleicons.org/opencv/5C3EE8",
    "openai": "https://cdn.simpleicons.org/openai/412991",
    "langchain": "https://cdn.simpleicons.org/langchain/1C3C3C",
    "huggingface": "https://cdn.simpleicons.org/huggingface/FFD21E",
    "pandas": "https://cdn.simpleicons.org/pandas/150458",
    "numpy": "https://cdn.simpleicons.org/numpy/013243",
    "scikit-learn": "https://cdn.simpleicons.org/scikitlearn/F7931E",
    "jupyter": "https://cdn.simpleicons.org/jupyter/F37626",
    
    // Others
    "stripe": "https://cdn.simpleicons.org/stripe/008CDD",
    "shopify": "https://cdn.simpleicons.org/shopify/7AB55C",
    "wordpress": "https://cdn.simpleicons.org/wordpress/21759B",
    "webflow": "https://cdn.simpleicons.org/webflow/4353FF",
    "contentful": "https://cdn.simpleicons.org/contentful/2478CC",
    "sanity": "https://cdn.simpleicons.org/sanity/F03E2F",
    "strapi": "https://cdn.simpleicons.org/strapi/4945FF",
    "postman": "https://cdn.simpleicons.org/postman/FF6C37",
    "npm": "https://cdn.simpleicons.org/npm/CB3837",
    "yarn": "https://cdn.simpleicons.org/yarn/2C8EBB",
    "pnpm": "https://cdn.simpleicons.org/pnpm/F69220",
    "slack": "https://cdn.simpleicons.org/slack/4A154B",
    "discord": "https://cdn.simpleicons.org/discord/5865F2",
    "notion": "https://cdn.simpleicons.org/notion/white",
    "jira": "https://cdn.simpleicons.org/jira/0052CC",
    "trello": "https://cdn.simpleicons.org/trello/0052CC",
    "bash": "https://cdn.simpleicons.org/gnubash/4EAA25",
    "vim": "https://cdn.simpleicons.org/vim/019733",
    "neovim": "https://cdn.simpleicons.org/neovim/57A143",
    "vscode": "https://cdn.simpleicons.org/visualstudiocode/007ACC",
    "vs code": "https://cdn.simpleicons.org/visualstudiocode/007ACC",
    "visual studio code": "https://cdn.simpleicons.org/visualstudiocode/007ACC",
    "intellij": "https://cdn.simpleicons.org/intellijidea/white",
    "three.js": "https://cdn.simpleicons.org/threedotjs/white",
    "threejs": "https://cdn.simpleicons.org/threedotjs/white",
    "d3": "https://cdn.simpleicons.org/d3dotjs/F9A03C",
    "d3.js": "https://cdn.simpleicons.org/d3dotjs/F9A03C",
    "socket.io": "https://cdn.simpleicons.org/socketdotio/white",
    "rabbitmq": "https://cdn.simpleicons.org/rabbitmq/FF6600",
    "kafka": "https://cdn.simpleicons.org/apachekafka/231F20",
    "apache kafka": "https://cdn.simpleicons.org/apachekafka/231F20",
  };
  
  const normalizedName = skillName.toLowerCase().trim();
  return logoMap[normalizedName] || null;
};

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "frontend":
      return <Code2 className="w-5 h-5" />;
    case "backend":
      return <Server className="w-5 h-5" />;
    case "database":
      return <Database className="w-5 h-5" />;
    case "design":
      return <Palette className="w-5 h-5" />;
    case "devops":
      return <Cloud className="w-5 h-5" />;
    default:
      return <Settings className="w-5 h-5" />;
  }
};

const getCategoryGradient = (category: string) => {
  switch (category.toLowerCase()) {
    case "frontend":
      return { from: "#3b82f6", to: "#8b5cf6", bg: "from-blue-500/20 to-purple-500/20" };
    case "backend":
      return { from: "#10b981", to: "#06b6d4", bg: "from-emerald-500/20 to-cyan-500/20" };
    case "database":
      return { from: "#f59e0b", to: "#ef4444", bg: "from-amber-500/20 to-red-500/20" };
    case "design":
      return { from: "#ec4899", to: "#8b5cf6", bg: "from-pink-500/20 to-purple-500/20" };
    case "devops":
      return { from: "#06b6d4", to: "#3b82f6", bg: "from-cyan-500/20 to-blue-500/20" };
    default:
      return { from: "#6b7280", to: "#374151", bg: "from-gray-500/20 to-gray-700/20" };
  }
};

export const SkillsSection = ({ items, themeMode = "dark" }: SkillsSectionProps) => {
  const isDark = themeMode === "dark";

  // Group by category
  const grouped = items.reduce((acc, item) => {
    const cat = item.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {} as Record<string, SkillItem[]>);

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className={`absolute inset-0 ${isDark ? "opacity-[0.03]" : "opacity-[0.02]"}`}
          style={{
            backgroundImage: `linear-gradient(90deg, currentColor 1px, transparent 1px), linear-gradient(currentColor 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating orbs */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-3xl ${isDark ? "bg-primary/10" : "bg-primary/5"}`}
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0],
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

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Tech Arsenal</span>
          </motion.div>
          <h2 className={`text-4xl md:text-5xl font-black mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
            Skills & Technologies
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        <div className="space-y-12">
          {Object.entries(grouped).map(([category, categoryItems], catIndex) => {
            const colors = getCategoryGradient(category);
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                {/* Category header */}
                <div className="flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`p-3 rounded-2xl bg-gradient-to-br ${colors.bg} border ${isDark ? "border-white/10" : "border-black/10"} shadow-lg`}
                    style={{ color: colors.from }}
                  >
                    {getCategoryIcon(category)}
                  </motion.div>
                  <h3 className={`text-2xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{category}</h3>
                  <div className={`flex-1 h-px bg-gradient-to-r from-current to-transparent ${isDark ? "opacity-20" : "opacity-10"}`} />
                  <span 
                    className="text-sm font-semibold px-3 py-1 rounded-full"
                    style={{ 
                      background: `linear-gradient(135deg, ${colors.from}20, ${colors.to}20)`,
                      color: colors.from 
                    }}
                  >
                    {categoryItems.length} skills
                  </span>
                </div>

                {/* Skills grid with logos */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {categoryItems.map((item, index) => {
                    const logoUrl = getSkillLogo(item.name);
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.03 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className={`group relative p-4 rounded-2xl border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                          isDark
                            ? "bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10"
                            : "bg-black/5 border-black/10 hover:border-black/30 hover:bg-black/10"
                        }`}
                      >
                        {/* Skill content */}
                        <div className="flex flex-col items-center text-center gap-3">
                          {/* Logo or fallback icon */}
                          <div 
                            className="w-14 h-14 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                            style={{
                              background: `linear-gradient(135deg, ${colors.from}15, ${colors.to}15)`,
                            }}
                          >
                            {logoUrl ? (
                              <img 
                                src={logoUrl} 
                                alt={item.name}
                                className="w-8 h-8 object-contain"
                                onError={(e) => {
                                  // Fallback to icon if image fails to load
                                  e.currentTarget.style.display = 'none';
                                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                }}
                              />
                            ) : null}
                            <div className={`${logoUrl ? 'hidden' : ''} text-2xl`} style={{ color: colors.from }}>
                              {getCategoryIcon(item.category)}
                            </div>
                          </div>

                          {/* Skill name */}
                          <span className={`font-semibold text-sm ${isDark ? "text-white" : "text-gray-900"}`}>
                            {item.name}
                          </span>

                          {/* Proficiency bar */}
                          <div className="w-full">
                            <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-black/10"}`}>
                              <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${item.level}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: index * 0.03, ease: "easeOut" }}
                                className="h-full rounded-full relative overflow-hidden"
                                style={{ background: `linear-gradient(90deg, ${colors.from}, ${colors.to})` }}
                              />
                            </div>
                            <span 
                              className="text-xs font-bold mt-1 block"
                              style={{ color: colors.from }}
                            >
                              {item.level}%
                            </span>
                          </div>
                        </div>

                        {/* Hover glow */}
                        <div
                          className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                          style={{
                            background: `linear-gradient(135deg, ${colors.from}10, ${colors.to}10)`,
                          }}
                        />
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Stats summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={`mt-16 p-8 rounded-3xl border backdrop-blur-sm ${
            isDark ? "bg-white/5 border-white/10" : "bg-black/5 border-black/10"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: items.length, label: "Total Skills", icon: "🛠️" },
              { value: Object.keys(grouped).length, label: "Categories", icon: "📁" },
              { value: `${Math.round(items.reduce((acc, i) => acc + i.level, 0) / items.length) || 0}%`, label: "Avg Proficiency", icon: "📊" },
              { value: items.filter(i => i.level >= 80).length, label: "Expert Level", icon: "⭐" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <span className="text-3xl mb-2 block">{stat.icon}</span>
                <div className={`text-3xl md:text-4xl font-black ${isDark ? "text-white" : "text-gray-900"}`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${isDark ? "text-gray-400" : "text-gray-600"}`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

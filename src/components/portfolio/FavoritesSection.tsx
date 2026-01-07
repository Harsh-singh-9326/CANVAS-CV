import { motion } from "framer-motion";
import { Star, Film, Tv, Book, Gamepad2, Music, Heart } from "lucide-react";
import { isSafeImageUrl } from "@/lib/url-validation";

interface FavoriteItem {
  title: string;
  category: string;
  imageUrl?: string;
  description?: string;
}

interface FavoritesSectionProps {
  items: FavoriteItem[];
  themeMode?: "light" | "dark";
  gradient?: { from: string; to: string };
}

const getCategoryIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case "movie":
      return <Film className="w-5 h-5" />;
    case "tv show":
      return <Tv className="w-5 h-5" />;
    case "anime":
      return <Star className="w-5 h-5" />;
    case "book":
      return <Book className="w-5 h-5" />;
    case "game":
      return <Gamepad2 className="w-5 h-5" />;
    case "music":
      return <Music className="w-5 h-5" />;
    default:
      return <Heart className="w-5 h-5" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case "movie":
      return { bg: "from-amber-500/20 to-orange-500/20", border: "border-amber-500/40", text: "text-amber-400" };
    case "tv show":
      return { bg: "from-blue-500/20 to-indigo-500/20", border: "border-blue-500/40", text: "text-blue-400" };
    case "anime":
      return { bg: "from-pink-500/20 to-rose-500/20", border: "border-pink-500/40", text: "text-pink-400" };
    case "book":
      return { bg: "from-emerald-500/20 to-green-500/20", border: "border-emerald-500/40", text: "text-emerald-400" };
    case "game":
      return { bg: "from-purple-500/20 to-violet-500/20", border: "border-purple-500/40", text: "text-purple-400" };
    case "music":
      return { bg: "from-cyan-500/20 to-teal-500/20", border: "border-cyan-500/40", text: "text-cyan-400" };
    default:
      return { bg: "from-gray-500/20 to-slate-500/20", border: "border-gray-500/40", text: "text-gray-400" };
  }
};

export const FavoritesSection = ({ items, themeMode = "dark" }: FavoritesSectionProps) => {
  const isDark = themeMode === "dark";

  // Group items by category
  const grouped = items.reduce((acc, item) => {
    const cat = item.category || "Other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {} as Record<string, FavoriteItem[]>);

  return (
    <section className="relative py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl md:text-5xl font-black mb-4 ${isDark ? "text-white" : "text-gray-900"}`}>
            My Favorites ❤️
          </h2>
          <p className={`text-lg ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Things I love and recommend
          </p>
        </motion.div>

        {Object.entries(grouped).map(([category, categoryItems], catIndex) => {
          const colors = getCategoryColor(category);
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="mb-12"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className={`${colors.text}`}>{getCategoryIcon(category)}</span>
                <h3 className={`text-xl font-bold ${isDark ? "text-white" : "text-gray-900"}`}>{category}</h3>
                <div className={`flex-1 h-px ${isDark ? "bg-white/10" : "bg-gray-200"}`} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {categoryItems.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className={`group relative overflow-hidden rounded-xl border ${colors.border} bg-gradient-to-br ${colors.bg} backdrop-blur-sm`}
                  >
                    {/* Image */}
                    <div className="aspect-[2/3] relative overflow-hidden">
                      {item.imageUrl && isSafeImageUrl(item.imageUrl) ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            target.nextElementSibling?.classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      {/* Fallback */}
                      <div className={`${item.imageUrl ? 'hidden' : ''} absolute inset-0 flex flex-col items-center justify-center ${isDark ? "bg-white/5" : "bg-black/5"}`}>
                        <span className={`${colors.text} mb-2`}>{getCategoryIcon(item.category)}</span>
                        <span className={`text-4xl`}>🎬</span>
                      </div>
                      
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      {/* Category badge */}
                      <div className={`absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-medium ${colors.text} ${isDark ? "bg-black/50" : "bg-white/80"} backdrop-blur-sm flex items-center gap-1`}>
                        {getCategoryIcon(item.category)}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h4 className="font-bold text-white text-sm line-clamp-2 mb-1">
                        {item.title}
                      </h4>
                      {item.description && (
                        <p className="text-xs text-white/70 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Hover glow effect */}
                    <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}>
                      <div className={`absolute inset-0 bg-gradient-to-t ${colors.bg} opacity-30`} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

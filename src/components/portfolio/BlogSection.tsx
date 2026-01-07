import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { format } from "date-fns";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  cover_image_url?: string;
  published_at?: string;
  created_at: string;
}

interface BlogSectionProps {
  posts: BlogPost[];
  portfolioSlug: string;
  themeColors?: {
    primary?: string;
    secondary?: string;
  };
}

export const BlogSection = ({ posts, portfolioSlug, themeColors }: BlogSectionProps) => {
  if (!posts || posts.length === 0) {
    return null;
  }

  const primaryColor = themeColors?.primary || "#FF6B35";

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Thoughts, insights, and stories from my journey
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <a
                href={`/p/${portfolioSlug}/blog/${post.slug}`}
                className="block h-full"
              >
                <div className="relative overflow-hidden rounded-xl bg-card border border-border h-full flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {post.cover_image_url ? (
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={post.cover_image_url}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                  ) : (
                    <div 
                      className="aspect-video flex items-center justify-center"
                      style={{ 
                        background: `linear-gradient(135deg, ${primaryColor}20, ${primaryColor}40)` 
                      }}
                    >
                      <span className="text-4xl">📝</span>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {format(new Date(post.published_at || post.created_at), "MMM d, yyyy")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {Math.ceil((post.excerpt?.length || 100) / 200)} min read
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                    )}

                    <div 
                      className="mt-4 flex items-center gap-2 text-sm font-medium transition-colors"
                      style={{ color: primaryColor }}
                    >
                      Read More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

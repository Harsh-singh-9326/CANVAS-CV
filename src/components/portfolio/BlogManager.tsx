import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { Plus, FileText, Eye, EyeOff, Calendar } from "lucide-react";
import { format } from "date-fns";
import { BlogEditor } from "./BlogEditor";

interface BlogPost {
  id: string;
  portfolio_id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  cover_image_url?: string;
  is_published: boolean;
  published_at?: string;
  created_at: string;
}

interface BlogManagerProps {
  portfolioId: string;
  userId: string;
}

export const BlogManager = ({ portfolioId, userId }: BlogManagerProps) => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("portfolio_id", portfolioId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [portfolioId]);

  const handleCreateNew = () => {
    setEditingPost({
      id: undefined,
      portfolio_id: portfolioId,
      title: "",
      slug: "",
      content: "",
      is_published: false,
    } as any);
    setIsCreating(true);
  };

  const handleEditPost = (post: BlogPost) => {
    setEditingPost(post);
    setIsCreating(false);
  };

  const handleSave = () => {
    setEditingPost(null);
    setIsCreating(false);
    fetchPosts();
  };

  const handleCancel = () => {
    setEditingPost(null);
    setIsCreating(false);
  };

  const handleDelete = () => {
    setEditingPost(null);
    fetchPosts();
  };

  if (editingPost || isCreating) {
    return (
      <BlogEditor
        post={editingPost || {
          portfolio_id: portfolioId,
          title: "",
          slug: "",
          content: "",
          is_published: false,
        } as any}
        userId={userId}
        onSave={handleSave}
        onCancel={handleCancel}
        onDelete={handleDelete}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Blog Posts</h3>
          <p className="text-sm text-muted-foreground">
            Write and publish articles to your portfolio
          </p>
        </div>
        <Button onClick={handleCreateNew}>
          <Plus className="h-4 w-4 mr-2" />
          New Post
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Loading posts...
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-border rounded-lg">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h4 className="text-lg font-medium mb-2">No blog posts yet</h4>
          <p className="text-sm text-muted-foreground mb-4">
            Start writing your first article
          </p>
          <Button onClick={handleCreateNew}>
            <Plus className="h-4 w-4 mr-2" />
            Create Your First Post
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex items-center gap-4 p-4 bg-card border border-border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
              onClick={() => handleEditPost(post)}
            >
              {post.cover_image_url ? (
                <img
                  src={post.cover_image_url}
                  alt={post.title}
                  className="w-16 h-12 object-cover rounded"
                />
              ) : (
                <div className="w-16 h-12 bg-muted rounded flex items-center justify-center">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                </div>
              )}

              <div className="flex-1 min-w-0">
                <h4 className="font-medium truncate">{post.title}</h4>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(post.created_at), "MMM d, yyyy")}
                  </span>
                  <span className="flex items-center gap-1">
                    {post.is_published ? (
                      <>
                        <Eye className="h-3 w-3" />
                        Published
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3 w-3" />
                        Draft
                      </>
                    )}
                  </span>
                </div>
              </div>

              <Button variant="ghost" size="sm">
                Edit
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

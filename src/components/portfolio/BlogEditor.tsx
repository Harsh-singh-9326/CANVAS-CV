import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { ImageUpload } from "./ImageUpload";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Save, Eye, Trash2, ArrowLeft } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface BlogPost {
  id?: string;
  portfolio_id: string;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  cover_image_url?: string;
  is_published: boolean;
}

interface BlogEditorProps {
  post: BlogPost;
  userId: string;
  onSave: () => void;
  onCancel: () => void;
  onDelete?: () => void;
}

export const BlogEditor = ({
  post: initialPost,
  userId,
  onSave,
  onCancel,
  onDelete,
}: BlogEditorProps) => {
  const [post, setPost] = useState<BlogPost>(initialPost);
  const [saving, setSaving] = useState(false);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 50);
  };

  const handleTitleChange = (title: string) => {
    setPost((prev) => ({
      ...prev,
      title,
      slug: prev.id ? prev.slug : generateSlug(title),
    }));
  };

  const handleSave = async () => {
    if (!post.title.trim()) {
      toast.error("Please enter a title");
      return;
    }
    if (!post.content.trim()) {
      toast.error("Please enter some content");
      return;
    }

    setSaving(true);

    try {
      const postData = {
        portfolio_id: post.portfolio_id,
        title: post.title,
        slug: post.slug || generateSlug(post.title),
        content: post.content,
        excerpt: post.excerpt || post.content.slice(0, 150) + "...",
        cover_image_url: post.cover_image_url,
        is_published: post.is_published,
        published_at: post.is_published ? new Date().toISOString() : null,
      };

      if (post.id) {
        const { error } = await supabase
          .from("blog_posts")
          .update(postData)
          .eq("id", post.id);

        if (error) throw error;
        toast.success("Post updated!");
      } else {
        const { error } = await supabase.from("blog_posts").insert(postData);

        if (error) throw error;
        toast.success("Post created!");
      }

      onSave();
    } catch (error: any) {
      console.error("Save error:", error);
      toast.error(error.message || "Failed to save post");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!post.id) return;

    try {
      const { error } = await supabase
        .from("blog_posts")
        .delete()
        .eq("id", post.id);

      if (error) throw error;
      toast.success("Post deleted!");
      onDelete?.();
    } catch (error: any) {
      toast.error(error.message || "Failed to delete post");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onCancel}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Posts
        </Button>

        <div className="flex items-center gap-2">
          {post.id && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete this post?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete
                    your blog post.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}

          <Button onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={post.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter post title..."
              className="text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slug">URL Slug</Label>
            <Input
              id="slug"
              value={post.slug}
              onChange={(e) => setPost((prev) => ({ ...prev, slug: e.target.value }))}
              placeholder="post-url-slug"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={post.content}
              onChange={(e) => setPost((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="Write your blog post content here..."
              className="min-h-[400px] font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="excerpt">Excerpt (optional)</Label>
            <Textarea
              id="excerpt"
              value={post.excerpt || ""}
              onChange={(e) => setPost((prev) => ({ ...prev, excerpt: e.target.value }))}
              placeholder="Brief summary of the post..."
              className="min-h-[100px]"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Cover Image</Label>
            <ImageUpload
              currentImageUrl={post.cover_image_url}
              onUpload={(url) => setPost((prev) => ({ ...prev, cover_image_url: url }))}
              folder="blog-covers"
              userId={userId}
              aspectRatio="wide"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <Label htmlFor="published">Publish</Label>
              <p className="text-xs text-muted-foreground">
                Make this post visible to everyone
              </p>
            </div>
            <Switch
              id="published"
              checked={post.is_published}
              onCheckedChange={(checked) =>
                setPost((prev) => ({ ...prev, is_published: checked }))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

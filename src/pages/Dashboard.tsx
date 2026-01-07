import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Plus, ExternalLink, Edit, Trash2, LogOut, Eye, EyeOff } from "lucide-react";

interface Portfolio {
  id: string;
  title: string;
  slug: string;
  template: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

const templates = [
  { id: "minimal", name: "Minimal", description: "Clean and simple", color: "bg-foreground" },
  { id: "cyberpunk", name: "Cyberpunk", description: "Neon and bold", color: "bg-primary" },
  { id: "anime", name: "Anime Studio", description: "Playful and creative", color: "bg-accent" },
  { id: "developer", name: "Developer", description: "Code-focused", color: "bg-secondary" },
];

const Dashboard = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [newPortfolioTitle, setNewPortfolioTitle] = useState("");
  const [loadingPortfolios, setLoadingPortfolios] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchPortfolios();
    }
  }, [user]);

  const fetchPortfolios = async () => {
    try {
      const { data, error } = await supabase
        .from("portfolios")
        .select("*")
        .eq("user_id", user?.id)
        .order("updated_at", { ascending: false });

      if (error) throw error;
      setPortfolios(data || []);
    } catch (error) {
      toast.error("Failed to load portfolios");
    } finally {
      setLoadingPortfolios(false);
    }
  };

  const createPortfolio = async () => {
    if (!selectedTemplate || !newPortfolioTitle.trim()) {
      toast.error("Please select a template and enter a title");
      return;
    }

    try {
      const slug = newPortfolioTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      
      const { data, error } = await supabase
        .from("portfolios")
        .insert({
          user_id: user?.id,
          title: newPortfolioTitle,
          slug: slug || `portfolio-${Date.now()}`,
          template: selectedTemplate,
        })
        .select()
        .single();

      if (error) {
        if (error.message.includes("duplicate")) {
          toast.error("A portfolio with this title already exists");
        } else {
          throw error;
        }
        return;
      }

      // Create default sections
      const defaultSections = [
        { portfolio_id: data.id, section_type: "hero", title: "Hero", sort_order: 0, content: { name: "", tagline: "", cta_text: "Contact Me" } },
        { portfolio_id: data.id, section_type: "about", title: "About Me", sort_order: 1, content: { bio: "" } },
        { portfolio_id: data.id, section_type: "experience", title: "Experience", sort_order: 2, content: { items: [] } },
        { portfolio_id: data.id, section_type: "projects", title: "Projects", sort_order: 3, content: { items: [] } },
        { portfolio_id: data.id, section_type: "skills", title: "Skills", sort_order: 4, content: { items: [] } },
        { portfolio_id: data.id, section_type: "contact", title: "Contact", sort_order: 5, content: { email: "", social_links: [] } },
      ];

      await supabase.from("portfolio_sections").insert(defaultSections);

      toast.success("Portfolio created!");
      setIsCreating(false);
      setSelectedTemplate(null);
      setNewPortfolioTitle("");
      navigate(`/editor/${data.id}`);
    } catch (error) {
      toast.error("Failed to create portfolio");
    }
  };

  const deletePortfolio = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio?")) return;

    try {
      const { error } = await supabase.from("portfolios").delete().eq("id", id);
      if (error) throw error;
      
      setPortfolios(portfolios.filter((p) => p.id !== id));
      toast.success("Portfolio deleted");
    } catch (error) {
      toast.error("Failed to delete portfolio");
    }
  };

  const togglePublish = async (portfolio: Portfolio) => {
    try {
      const { error } = await supabase
        .from("portfolios")
        .update({ is_published: !portfolio.is_published })
        .eq("id", portfolio.id);

      if (error) throw error;

      setPortfolios(portfolios.map((p) =>
        p.id === portfolio.id ? { ...p, is_published: !p.is_published } : p
      ));
      toast.success(portfolio.is_published ? "Portfolio unpublished" : "Portfolio published!");
    } catch (error) {
      toast.error("Failed to update portfolio");
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (loading || loadingPortfolios) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-xl font-body text-muted-foreground">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b-2 border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/" className="font-display text-xl font-bold text-foreground">
              Portfolio<span className="text-primary">Maker</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground font-body hidden md:block">
              {user?.email}
            </span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        {/* Page Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12">
          <div>
            <h1 className="text-editorial text-3xl md:text-4xl mb-2">Your Portfolios</h1>
            <p className="text-muted-foreground font-body">
              Create and manage your professional portfolios
            </p>
          </div>
          <Button size="lg" onClick={() => setIsCreating(true)}>
            <Plus className="w-5 h-5 mr-2" />
            New Portfolio
          </Button>
        </div>

        {/* Create New Portfolio Modal */}
        {isCreating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setIsCreating(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="card-brutal bg-card p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="font-display text-2xl font-bold mb-6">Create New Portfolio</h2>
              
              <div className="mb-6">
                <label className="block text-sm font-body font-medium mb-2">Portfolio Title</label>
                <input
                  type="text"
                  value={newPortfolioTitle}
                  onChange={(e) => setNewPortfolioTitle(e.target.value)}
                  placeholder="My Awesome Portfolio"
                  className="w-full h-12 px-4 bg-background border-2 border-border text-foreground font-body focus:outline-none focus:border-primary"
                />
              </div>

              <div className="mb-8">
                <label className="block text-sm font-body font-medium mb-4">Choose a Template</label>
                <div className="grid grid-cols-2 gap-4">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      onClick={() => setSelectedTemplate(template.id)}
                      className={`cursor-pointer p-4 border-2 transition-all ${
                        selectedTemplate === template.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-muted-foreground"
                      }`}
                    >
                      <div className={`w-full h-24 ${template.color} mb-3`} />
                      <h3 className="font-display font-semibold">{template.name}</h3>
                      <p className="text-sm text-muted-foreground font-body">{template.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setIsCreating(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={createPortfolio} className="flex-1">
                  Create Portfolio
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Portfolios Grid */}
        {portfolios.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-brutal bg-card p-12 text-center"
          >
            <div className="text-6xl mb-4">📁</div>
            <h3 className="font-display text-xl font-semibold mb-2">No portfolios yet</h3>
            <p className="text-muted-foreground font-body mb-6">
              Create your first portfolio to get started
            </p>
            <Button onClick={() => setIsCreating(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Create Portfolio
            </Button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio, index) => (
              <motion.div
                key={portfolio.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card-brutal bg-card overflow-hidden group"
              >
                {/* Preview */}
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl">
                      {portfolio.template === "cyberpunk" ? "🌆" :
                       portfolio.template === "anime" ? "🎌" :
                       portfolio.template === "developer" ? "💻" : "✨"}
                    </span>
                  </div>
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 text-xs font-body uppercase tracking-wider ${
                      portfolio.is_published 
                        ? "bg-secondary text-secondary-foreground" 
                        : "bg-muted-foreground/20 text-muted-foreground"
                    }`}>
                      {portfolio.is_published ? "Published" : "Draft"}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-display text-lg font-semibold mb-1 truncate">
                    {portfolio.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body capitalize mb-4">
                    {portfolio.template} Template
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/editor/${portfolio.id}`)}
                      className="flex-1"
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => togglePublish(portfolio)}
                      title={portfolio.is_published ? "Unpublish" : "Publish"}
                    >
                      {portfolio.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    {portfolio.is_published && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(`/p/${portfolio.slug}`, "_blank")}
                        title="View Live"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => deletePortfolio(portfolio.id)}
                      className="text-destructive hover:bg-destructive hover:text-destructive-foreground"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

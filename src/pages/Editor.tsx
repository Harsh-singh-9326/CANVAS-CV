import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { ExportOptions } from "@/components/portfolio/ExportOptions";
import { ImageUpload } from "@/components/portfolio/ImageUpload";
import { BlogManager } from "@/components/portfolio/BlogManager";
import { ResumeExport } from "@/components/portfolio/ResumeExport";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableSectionItem } from "@/components/portfolio/SortableSectionItem";
import {
  ArrowLeft, 
  Save, 
  Eye, 
  Plus,
  Trash2,
  ExternalLink,
  Palette,
  Sun,
  Moon,
  Layout,
  Download,
  Github,
  MessageCircle,
  FileText,
  Image
} from "lucide-react";

interface Section {
  id: string;
  section_type: string;
  title: string;
  content: any;
  sort_order: number;
  is_enabled: boolean;
}

interface Portfolio {
  id: string;
  title: string;
  slug: string;
  template: string;
  is_published: boolean;
  theme_colors?: any;
}

const sectionIcons: Record<string, string> = {
  hero: "🦸",
  about: "👤",
  experience: "💼",
  projects: "🚀",
  skills: "⚡",
  education: "🎓",
  certifications: "🏆",
  contact: "📧",
  favorites: "🎬",
  quotes: "💬",
  github: "🐙",
  blog: "📝",
};

const templates = [
  { id: "minimal", name: "Minimal", icon: "◻️" },
  { id: "cyberpunk", name: "Cyberpunk", icon: "🌆" },
  { id: "anime", name: "Anime", icon: "🌸" },
  { id: "creative", name: "Creative", icon: "🎨" },
  { id: "professional", name: "Professional", icon: "💼" },
  { id: "glass", name: "Glass", icon: "✨" },
  { id: "neon", name: "Neon", icon: "⚡" },
  { id: "retro", name: "Retro", icon: "📻" },
];

const gradientPresets = [
  { name: "Purple Night", from: "#1a1a2e", to: "#16213e" },
  { name: "Ocean Blue", from: "#0f172a", to: "#1e3a5f" },
  { name: "Sunset", from: "#2d1b3d", to: "#1a1a2e" },
  { name: "Forest", from: "#0d1f17", to: "#1a2f1a" },
  { name: "Neon Pink", from: "#0a0014", to: "#1a0a2e" },
  { name: "Retro Orange", from: "#1a0a0a", to: "#0a0a1a" },
  { name: "Light Blue", from: "#f0f4ff", to: "#e8f0fe" },
  { name: "Light Pink", from: "#fff0f5", to: "#ffe4ec" },
  { name: "Cyber Purple", from: "#0d0015", to: "#1a0030" },
  { name: "Midnight", from: "#020617", to: "#0f172a" },
  { name: "Warm Sunset", from: "#1a0a00", to: "#2d1500" },
  { name: "Cool Mint", from: "#001a1a", to: "#002d2d" },
];

const favoriteCategories = ["Movie", "Anime", "TV Show", "Book", "Game", "Music"];

const Editor = () => {
  const { id } = useParams<{ id: string }>();
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  // Drag and drop sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showResumeExport, setShowResumeExport] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const autoSaveTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastSavedPortfolioRef = useRef<string>("");
  const lastSavedSectionsRef = useRef<string>("");

  // Handle drag end for section reordering
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        
        const newItems = arrayMove(items, oldIndex, newIndex).map((item, index) => ({
          ...item,
          sort_order: index,
        }));
        
        return newItems;
      });
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user && id) {
      fetchPortfolio();
    }
  }, [user, id]);

  const fetchPortfolio = async () => {
    try {
      const { data: portfolioData, error: portfolioError } = await supabase
        .from("portfolios")
        .select("*")
        .eq("id", id)
        .eq("user_id", user?.id)
        .single();

      if (portfolioError) throw portfolioError;
      setPortfolio(portfolioData);

      const { data: sectionsData, error: sectionsError } = await supabase
        .from("portfolio_sections")
        .select("*")
        .eq("portfolio_id", id)
        .order("sort_order");

      if (sectionsError) throw sectionsError;
      
      // Ensure favorites, quotes, and github sections exist
      let updatedSections = sectionsData || [];
      const sectionTypes = updatedSections.map(s => s.section_type);
      
      const missingTypes = ["favorites", "quotes", "github"].filter(t => !sectionTypes.includes(t));
      
      for (const type of missingTypes) {
        const newSection = {
          portfolio_id: id!,
          section_type: type,
          title: type === "favorites" ? "My Favorites" : type === "quotes" ? "Favorite Quotes" : "GitHub Activity",
          content: type === "favorites" ? { items: [] } : type === "quotes" ? { items: [] } : { username: "" },
          sort_order: updatedSections.length,
          is_enabled: false
        };
        
        const { data: created, error: createError } = await supabase
          .from("portfolio_sections")
          .insert(newSection)
          .select()
          .single();
          
        if (!createError && created) {
          updatedSections.push(created);
        }
      }
      
      setSections(updatedSections);
      
      if (updatedSections.length > 0) {
        setActiveSection(updatedSections[0].id);
      }
    } catch (error) {
      toast.error("Failed to load portfolio");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const savePortfolio = useCallback(async (silent = false) => {
    if (!portfolio || !id) return;
    
    setSaving(true);
    try {
      const { error: portfolioError } = await supabase
        .from("portfolios")
        .update({
          title: portfolio?.title,
          slug: portfolio?.slug,
          template: portfolio?.template,
          theme_colors: portfolio?.theme_colors,
        })
        .eq("id", id);

      if (portfolioError) throw portfolioError;

      for (const section of sections) {
        const { error } = await supabase
          .from("portfolio_sections")
          .update({
            title: section.title,
            content: section.content,
            is_enabled: section.is_enabled,
            sort_order: section.sort_order,
          })
          .eq("id", section.id);

        if (error) throw error;
      }

      // Update refs to track saved state
      lastSavedPortfolioRef.current = JSON.stringify(portfolio);
      lastSavedSectionsRef.current = JSON.stringify(sections);
      setHasUnsavedChanges(false);

      if (!silent) {
        toast.success("Portfolio saved!");
      }
    } catch (error) {
      if (!silent) {
        toast.error("Failed to save portfolio");
      }
    } finally {
      setSaving(false);
    }
  }, [portfolio, sections, id]);

  // Auto-save on changes with debounce
  useEffect(() => {
    if (!portfolio || loading) return;

    const currentPortfolio = JSON.stringify(portfolio);
    const currentSections = JSON.stringify(sections);

    // Check if there are actual changes
    if (
      currentPortfolio !== lastSavedPortfolioRef.current ||
      currentSections !== lastSavedSectionsRef.current
    ) {
      setHasUnsavedChanges(true);

      // Clear existing timeout
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }

      // Auto-save after 2 seconds of no changes
      autoSaveTimeoutRef.current = setTimeout(() => {
        savePortfolio(true);
      }, 2000);
    }

    return () => {
      if (autoSaveTimeoutRef.current) {
        clearTimeout(autoSaveTimeoutRef.current);
      }
    };
  }, [portfolio, sections, loading, savePortfolio]);

  // Save on window blur (when user switches tabs/windows)
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && hasUnsavedChanges) {
        savePortfolio(true);
      }
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        savePortfolio(true);
        e.preventDefault();
        e.returnValue = '';
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedChanges, savePortfolio]);

  // Initialize saved state refs after fetching
  useEffect(() => {
    if (portfolio && sections.length > 0 && !loading) {
      lastSavedPortfolioRef.current = JSON.stringify(portfolio);
      lastSavedSectionsRef.current = JSON.stringify(sections);
    }
  }, [loading]);

  const updateThemeColors = (updates: any) => {
    setPortfolio({ 
      ...portfolio!, 
      theme_colors: { ...(portfolio?.theme_colors || {}), ...updates } 
    });
  };

  const toggleSection = (sectionId: string) => {
    setSections(sections.map((s) =>
      s.id === sectionId ? { ...s, is_enabled: !s.is_enabled } : s
    ));
  };

  const updateSectionContent = (sectionId: string, content: any) => {
    setSections(sections.map((s) =>
      s.id === sectionId ? { ...s, content: { ...s.content, ...content } } : s
    ));
  };

  const publishPortfolio = async () => {
    try {
      const { error } = await supabase
        .from("portfolios")
        .update({ is_published: !portfolio?.is_published })
        .eq("id", id);

      if (error) throw error;

      setPortfolio({ ...portfolio!, is_published: !portfolio?.is_published });
      toast.success(portfolio?.is_published ? "Portfolio unpublished" : "Portfolio published!");
    } catch (error) {
      toast.error("Failed to update portfolio");
    }
  };

  const addItem = (sectionType: string, defaultItem: any) => {
    const section = sections.find(s => s.section_type === sectionType);
    if (section) {
      const items = section.content.items || [];
      updateSectionContent(section.id, { items: [...items, defaultItem] });
    }
  };

  const removeItem = (sectionType: string, index: number) => {
    const section = sections.find(s => s.section_type === sectionType);
    if (section) {
      const items = [...(section.content.items || [])];
      items.splice(index, 1);
      updateSectionContent(section.id, { items });
    }
  };

  const updateItem = (sectionType: string, index: number, updates: any) => {
    const section = sections.find(s => s.section_type === sectionType);
    if (section) {
      const items = [...(section.content.items || [])];
      items[index] = { ...items[index], ...updates };
      updateSectionContent(section.id, { items });
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-xl font-body text-muted-foreground">Loading editor...</div>
      </div>
    );
  }

  const activeSectionData = sections.find((s) => s.id === activeSection);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b-2 border-border bg-card sticky top-0 z-50">
        <div className="px-4 md:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <Input
              value={portfolio?.title || ""}
              onChange={(e) => setPortfolio({ ...portfolio!, title: e.target.value })}
              className="font-display font-semibold text-lg bg-transparent border-none h-auto p-0 focus-visible:ring-0 w-48 md:w-auto"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowResumeExport(true)}>
              <FileText className="w-4 h-4 mr-2" />
              Resume
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowExport(true)}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm" onClick={() => savePortfolio()} disabled={saving}>
              <Save className="w-4 h-4 mr-2" />
              {saving ? "Saving..." : hasUnsavedChanges ? "Save*" : "Saved"}
            </Button>
            <Button
              variant={portfolio?.is_published ? "secondary" : "default"}
              size="sm"
              onClick={publishPortfolio}
            >
              <Eye className="w-4 h-4 mr-2" />
              {portfolio?.is_published ? "Unpublish" : "Publish"}
            </Button>
            {portfolio?.is_published && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(`/p/${portfolio.slug}`, "_blank")}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </header>

      <Tabs defaultValue="sections" className="flex-1 flex flex-col">
        <div className="border-b border-border bg-card px-4">
          <TabsList className="h-12 bg-transparent">
            <TabsTrigger value="sections" className="gap-2">
              <Layout className="w-4 h-4" /> Sections
            </TabsTrigger>
            <TabsTrigger value="blog" className="gap-2">
              <FileText className="w-4 h-4" /> Blog
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="sections" className="flex-1 flex mt-0">
          {/* Sidebar */}
          <aside className="w-72 border-r-2 border-border bg-card overflow-y-auto hidden md:block">
          <div className="p-4">
            {/* Template & Theme Settings */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                <Layout className="w-4 h-4" /> Template
              </h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setPortfolio({ ...portfolio!, template: t.id })}
                    className={`p-2 text-xs border-2 transition-all ${
                      portfolio?.template === t.id
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <span className="block text-lg mb-1">{t.icon}</span>
                    {t.name}
                  </button>
                ))}
              </div>

              <h4 className="font-body text-sm font-medium mb-2 flex items-center gap-2">
                <Sun className="w-3 h-3" /> Theme
              </h4>
              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => updateThemeColors({ themeMode: "light" })}
                  className={`flex-1 py-2 text-xs border-2 ${
                    portfolio?.theme_colors?.themeMode === "light" ? "border-primary bg-primary/10" : "border-border"
                  }`}
                >
                  <Sun className="w-4 h-4 mx-auto mb-1" /> Light
                </button>
                <button
                  onClick={() => updateThemeColors({ themeMode: "dark" })}
                  className={`flex-1 py-2 text-xs border-2 ${
                    portfolio?.theme_colors?.themeMode !== "light" ? "border-primary bg-primary/10" : "border-border"
                  }`}
                >
                  <Moon className="w-4 h-4 mx-auto mb-1" /> Dark
                </button>
              </div>

              <h4 className="font-body text-sm font-medium mb-2 flex items-center gap-2">
                <Palette className="w-3 h-3" /> Gradient
              </h4>
              <div className="grid grid-cols-4 gap-2">
                {gradientPresets.map((g, i) => (
                  <button
                    key={i}
                    onClick={() => updateThemeColors({ gradient: { from: g.from, to: g.to } })}
                    className={`h-8 rounded border-2 transition-all ${
                      portfolio?.theme_colors?.gradient?.from === g.from 
                        ? "border-primary ring-2 ring-primary/50" 
                        : "border-border hover:border-primary"
                    }`}
                    style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                    title={g.name}
                  />
                ))}
              </div>
            </div>

            <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-4">
              Sections (Drag to Reorder)
            </h3>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={sections.map(s => s.id)}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-2">
                  {sections.map((section) => (
                    <SortableSectionItem
                      key={section.id}
                      section={section}
                      isActive={activeSection === section.id}
                      sectionIcon={sectionIcons[section.section_type] || "📄"}
                      onClick={() => setActiveSection(section.id)}
                      onToggle={(e) => {
                        e.stopPropagation();
                        toggleSection(section.id);
                      }}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto p-6 md:p-8">
            {activeSectionData && (
              <motion.div
                key={activeSectionData.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-4xl">{sectionIcons[activeSectionData.section_type]}</span>
                  <div>
                    <h2 className="font-display text-2xl font-bold">{activeSectionData.title}</h2>
                    <p className="text-muted-foreground font-body text-sm">
                      Edit your {activeSectionData.section_type} section
                    </p>
                  </div>
                </div>

                {/* Hero Section Editor */}
                {activeSectionData.section_type === "hero" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-body font-medium mb-2 flex items-center gap-2">
                        <Image className="w-4 h-4" /> Profile Photo
                      </label>
                      <ImageUpload
                        currentImageUrl={activeSectionData.content.avatar_url}
                        onUpload={(url) => updateSectionContent(activeSectionData.id, { avatar_url: url })}
                        folder="avatars"
                        userId={user?.id || ""}
                        aspectRatio="square"
                        className="w-32"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">Your Name</label>
                      <Input
                        value={activeSectionData.content.name || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { name: e.target.value })}
                        placeholder="John Doe"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">Tagline / Title</label>
                      <Input
                        value={activeSectionData.content.tagline || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { tagline: e.target.value })}
                        placeholder="Full Stack Developer & Designer"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">CTA Button Text</label>
                      <Input
                        value={activeSectionData.content.cta_text || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { cta_text: e.target.value })}
                        placeholder="Get in Touch"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                  </div>
                )}

                {/* About Section Editor */}
                {activeSectionData.section_type === "about" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">About Me</label>
                      <textarea
                        value={activeSectionData.content.bio || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { bio: e.target.value })}
                        placeholder="Tell your story..."
                        className="w-full h-48 p-4 bg-card border-2 border-border text-foreground font-body resize-none focus:outline-none focus:border-primary"
                      />
                    </div>
                  </div>
                )}

                {/* Experience Section Editor */}
                {activeSectionData.section_type === "experience" && (
                  <div className="space-y-6">
                    {(activeSectionData.content.items || []).map((item: any, index: number) => (
                      <div key={index} className="bg-card border-2 border-border p-4 relative rounded-lg">
                        <button
                          onClick={() => removeItem("experience", index)}
                          className="absolute top-4 right-4 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid gap-4">
                          <Input
                            value={item.company || ""}
                            onChange={(e) => updateItem("experience", index, { company: e.target.value })}
                            placeholder="Company Name"
                            className="bg-background border-2"
                          />
                          <Input
                            value={item.role || ""}
                            onChange={(e) => updateItem("experience", index, { role: e.target.value })}
                            placeholder="Your Role"
                            className="bg-background border-2"
                          />
                          <Input
                            value={item.duration || ""}
                            onChange={(e) => updateItem("experience", index, { duration: e.target.value })}
                            placeholder="2020 - Present"
                            className="bg-background border-2"
                          />
                          <textarea
                            value={item.description || ""}
                            onChange={(e) => updateItem("experience", index, { description: e.target.value })}
                            placeholder="Describe your responsibilities..."
                            className="w-full h-24 p-3 bg-background border-2 border-border text-foreground font-body resize-none focus:outline-none focus:border-primary"
                          />
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      onClick={() => addItem("experience", { company: "", role: "", duration: "", description: "" })} 
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Experience
                    </Button>
                  </div>
                )}

                {/* Projects Section Editor */}
                {activeSectionData.section_type === "projects" && (
                  <div className="space-y-6">
                    {(activeSectionData.content.items || []).map((item: any, index: number) => (
                      <div key={index} className="bg-card border-2 border-border p-4 relative rounded-lg">
                        <button
                          onClick={() => removeItem("projects", index)}
                          className="absolute top-4 right-4 text-muted-foreground hover:text-destructive z-10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid gap-4">
                          {/* Project Thumbnail Upload */}
                          <div>
                            <label className="block text-sm font-body font-medium mb-2 flex items-center gap-2">
                              <Image className="w-4 h-4" /> Project Thumbnail
                            </label>
                            <ImageUpload
                              currentImageUrl={item.image}
                              onUpload={(url) => updateItem("projects", index, { image: url })}
                              folder="projects"
                              userId={user?.id || ""}
                              aspectRatio="wide"
                            />
                          </div>
                          <Input
                            value={item.name || ""}
                            onChange={(e) => updateItem("projects", index, { name: e.target.value })}
                            placeholder="Project Name"
                            className="bg-background border-2"
                          />
                          <textarea
                            value={item.description || ""}
                            onChange={(e) => updateItem("projects", index, { description: e.target.value })}
                            placeholder="Describe your project..."
                            className="w-full h-24 p-3 bg-background border-2 border-border text-foreground font-body resize-none focus:outline-none focus:border-primary"
                          />
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              value={item.link || ""}
                              onChange={(e) => updateItem("projects", index, { link: e.target.value })}
                              placeholder="Live URL"
                              className="bg-background border-2"
                            />
                            <Input
                              value={item.github || ""}
                              onChange={(e) => updateItem("projects", index, { github: e.target.value })}
                              placeholder="GitHub URL"
                              className="bg-background border-2"
                            />
                          </div>
                          <Input
                            value={(item.tags || []).join(", ")}
                            onChange={(e) => updateItem("projects", index, { tags: e.target.value.split(",").map((t: string) => t.trim()) })}
                            placeholder="React, TypeScript, Tailwind (comma-separated)"
                            className="bg-background border-2"
                          />
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      onClick={() => addItem("projects", { name: "", description: "", link: "", github: "", tags: [], image: "" })} 
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Project
                    </Button>
                  </div>
                )}

                {/* Skills Section Editor */}
                {activeSectionData.section_type === "skills" && (
                  <div className="space-y-6">
                    {(activeSectionData.content.items || []).map((item: any, index: number) => (
                      <div key={index} className="bg-card border-2 border-border p-4 relative rounded-lg">
                        <button
                          onClick={() => removeItem("skills", index)}
                          className="absolute top-4 right-4 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              value={item.name || ""}
                              onChange={(e) => updateItem("skills", index, { name: e.target.value })}
                              placeholder="Skill Name"
                              className="bg-background border-2"
                            />
                            <select
                              value={item.category || "Frontend"}
                              onChange={(e) => updateItem("skills", index, { category: e.target.value })}
                              className="h-10 px-3 bg-background border-2 border-border text-foreground font-body focus:outline-none focus:border-primary rounded"
                            >
                              <option value="Frontend">Frontend</option>
                              <option value="Backend">Backend</option>
                              <option value="Database">Database</option>
                              <option value="DevOps">DevOps</option>
                              <option value="Design">Design</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-body mb-2">
                              Proficiency: {item.level || 80}%
                            </label>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={item.level || 80}
                              onChange={(e) => updateItem("skills", index, { level: parseInt(e.target.value) })}
                              className="w-full"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      onClick={() => addItem("skills", { name: "", level: 80, category: "Frontend" })} 
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Skill
                    </Button>
                  </div>
                )}

                {/* Contact Section Editor */}
                {activeSectionData.section_type === "contact" && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">Email Address</label>
                      <Input
                        type="email"
                        value={activeSectionData.content.email || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { email: e.target.value })}
                        placeholder="you@example.com"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2 flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" /> WhatsApp Number
                      </label>
                      <Input
                        value={activeSectionData.content.whatsapp || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { whatsapp: e.target.value })}
                        placeholder="+1234567890 (with country code)"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">LinkedIn URL</label>
                      <Input
                        value={activeSectionData.content.linkedin || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { linkedin: e.target.value })}
                        placeholder="https://linkedin.com/in/yourprofile"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">GitHub URL</label>
                      <Input
                        value={activeSectionData.content.github || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { github: e.target.value })}
                        placeholder="https://github.com/yourusername"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2">Twitter / X URL</label>
                      <Input
                        value={activeSectionData.content.twitter || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { twitter: e.target.value })}
                        placeholder="https://twitter.com/yourhandle"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                  </div>
                )}

                {/* Favorites Section Editor */}
                {activeSectionData.section_type === "favorites" && (
                  <div className="space-y-6">
                    <p className="text-muted-foreground text-sm">
                      Add your favorite movies, anime, TV shows, books, games, or music!
                    </p>
                    {(activeSectionData.content.items || []).map((item: any, index: number) => (
                      <div key={index} className="bg-card border-2 border-border p-4 relative rounded-lg">
                        <button
                          onClick={() => removeItem("favorites", index)}
                          className="absolute top-4 right-4 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid gap-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Input
                              value={item.title || ""}
                              onChange={(e) => updateItem("favorites", index, { title: e.target.value })}
                              placeholder="Title (e.g., Attack on Titan)"
                              className="bg-background border-2"
                            />
                            <select
                              value={item.category || "Anime"}
                              onChange={(e) => updateItem("favorites", index, { category: e.target.value })}
                              className="h-10 px-3 bg-background border-2 border-border text-foreground font-body focus:outline-none focus:border-primary rounded"
                            >
                              {favoriteCategories.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                              ))}
                            </select>
                          </div>
                          
                          <div>
                            <label className="block text-sm font-body font-medium mb-2 flex items-center gap-2">
                              <Image className="w-4 h-4" /> Cover Image
                            </label>
                            <ImageUpload
                              currentImageUrl={item.imageUrl}
                              onUpload={(url) => updateItem("favorites", index, { imageUrl: url })}
                              folder="favorites"
                              userId={user?.id || ""}
                              aspectRatio="portrait"
                            />
                          </div>

                          <textarea
                            value={item.description || ""}
                            onChange={(e) => updateItem("favorites", index, { description: e.target.value })}
                            placeholder="Why do you love it? (optional)"
                            className="w-full h-20 p-3 bg-background border-2 border-border text-foreground font-body resize-none focus:outline-none focus:border-primary rounded"
                          />
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      onClick={() => addItem("favorites", { title: "", category: "Anime", imageUrl: "", description: "" })} 
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Favorite
                    </Button>
                  </div>
                )}

                {/* Quotes Section Editor */}
                {activeSectionData.section_type === "quotes" && (
                  <div className="space-y-6">
                    <p className="text-muted-foreground text-sm">
                      Add your favorite quotes that inspire you!
                    </p>
                    {(activeSectionData.content.items || []).map((item: any, index: number) => (
                      <div key={index} className="bg-card border-2 border-border p-4 relative rounded-lg">
                        <button
                          onClick={() => removeItem("quotes", index)}
                          className="absolute top-4 right-4 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="grid gap-4">
                          <textarea
                            value={item.quote || ""}
                            onChange={(e) => updateItem("quotes", index, { quote: e.target.value })}
                            placeholder="The quote..."
                            className="w-full h-24 p-3 bg-background border-2 border-border text-foreground font-body resize-none focus:outline-none focus:border-primary rounded"
                          />
                          <Input
                            value={item.author || ""}
                            onChange={(e) => updateItem("quotes", index, { author: e.target.value })}
                            placeholder="Author / Source"
                            className="bg-background border-2"
                          />
                        </div>
                      </div>
                    ))}
                    <Button 
                      variant="outline" 
                      onClick={() => addItem("quotes", { quote: "", author: "" })} 
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Quote
                    </Button>
                  </div>
                )}

                {/* GitHub Section Editor */}
                {activeSectionData.section_type === "github" && (
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-sm">
                      Connect your GitHub to display your contribution graph!
                    </p>
                    <div>
                      <label className="block text-sm font-body font-medium mb-2 flex items-center gap-2">
                        <Github className="w-4 h-4" /> GitHub Username
                      </label>
                      <Input
                        value={activeSectionData.content.username || ""}
                        onChange={(e) => updateSectionContent(activeSectionData.id, { username: e.target.value })}
                        placeholder="yourusername"
                        className="h-12 bg-card border-2"
                      />
                    </div>
                    {activeSectionData.content.username && (
                      <div className="bg-muted/30 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">Preview:</p>
                        <div className="text-sm">
                          Contribution graph will be shown for @{activeSectionData.content.username}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </div>
        </main>
        </TabsContent>

        {/* Blog Tab Content */}
        <TabsContent value="blog" className="flex-1 p-6 md:p-8 overflow-y-auto mt-0">
          {portfolio && user && (
            <BlogManager portfolioId={portfolio.id} userId={user.id} />
          )}
        </TabsContent>
      </Tabs>

      {/* Export Modal */}
      <ExportOptions 
        portfolioSlug={portfolio?.slug || ""} 
        portfolioData={portfolio}
        sectionsData={sections}
        isOpen={showExport} 
        onClose={() => setShowExport(false)} 
      />

      {/* Resume Export Modal */}
      <ResumeExport
        isOpen={showResumeExport}
        onClose={() => setShowResumeExport(false)}
        portfolioTitle={portfolio?.title || "Portfolio"}
        sections={sections}
        themeColors={portfolio?.theme_colors}
      />
    </div>
  );
};

export default Editor;

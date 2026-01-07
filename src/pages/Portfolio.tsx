import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { CursorCharacter } from "@/components/portfolio/CursorCharacter";
import { CursorToggle } from "@/components/portfolio/CursorToggle";
import { VisitorCounter } from "@/components/portfolio/VisitorCounter";
import { CyberpunkTemplate } from "@/components/portfolio/templates/CyberpunkTemplate";
import { AnimeTemplate } from "@/components/portfolio/templates/AnimeTemplate";
import { MinimalTemplate } from "@/components/portfolio/templates/MinimalTemplate";
import { CreativeTemplate } from "@/components/portfolio/templates/CreativeTemplate";
import { ProfessionalTemplate } from "@/components/portfolio/templates/ProfessionalTemplate";
import { GlassTemplate } from "@/components/portfolio/templates/GlassTemplate";
import { NeonTemplate } from "@/components/portfolio/templates/NeonTemplate";
import { RetroTemplate } from "@/components/portfolio/templates/RetroTemplate";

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
  theme_colors: any;
  user_id: string;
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

interface UserEmail {
  email: string;
}

const Portfolio = () => {
  const { slug } = useParams<{ slug: string }>();
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [sections, setSections] = useState<Section[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [ownerEmail, setOwnerEmail] = useState<string | undefined>();
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);

  useEffect(() => {
    if (slug) {
      fetchPortfolio();
    }
  }, [slug]);

  const fetchPortfolio = async () => {
    try {
      const { data: portfolioData, error: portfolioError } = await supabase
        .from("portfolios")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .maybeSingle();

      if (portfolioError) throw portfolioError;
      
      if (!portfolioData) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setPortfolio(portfolioData);

      const { data: sectionsData, error: sectionsError } = await supabase
        .from("portfolio_sections")
        .select("*")
        .eq("portfolio_id", portfolioData.id)
        .eq("is_enabled", true)
        .order("sort_order");

      if (sectionsError) throw sectionsError;
      setSections(sectionsData || []);

      // Fetch published blog posts
      const { data: postsData, error: postsError } = await supabase
        .from("blog_posts")
        .select("id, title, slug, excerpt, cover_image_url, published_at, created_at")
        .eq("portfolio_id", portfolioData.id)
        .eq("is_published", true)
        .order("published_at", { ascending: false })
        .limit(6);

      if (!postsError) {
        setBlogPosts(postsData || []);
      }

      // Fetch contact section email as owner email for contact form notifications
      const contactSection = sectionsData?.find(s => s.section_type === "contact");
      const contactContent = contactSection?.content as { email?: string } | null;
      if (contactContent?.email) {
        setOwnerEmail(contactContent.email);
      }
    } catch (error) {
      console.error("Error fetching portfolio:", error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-xl font-body text-muted-foreground">Loading portfolio...</div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h1 className="font-display text-2xl font-bold mb-2">Portfolio Not Found</h1>
          <p className="text-muted-foreground font-body mb-6">
            This portfolio doesn't exist or hasn't been published yet.
          </p>
          <Button onClick={() => window.location.href = "/"}>
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    const themeColors = portfolio?.theme_colors as { themeMode?: string; gradient?: { from: string; to: string } } | null;
    const themeMode = (themeColors?.themeMode as "light" | "dark") || "dark";
    const gradient = themeColors?.gradient;
    const title = portfolio?.title || "Portfolio";

    switch (portfolio?.template) {
      case 'cyberpunk':
        return <CyberpunkTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'anime':
        return <AnimeTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'creative':
        return <CreativeTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'professional':
        return <ProfessionalTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'glass':
        return <GlassTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'neon':
        return <NeonTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'retro':
        return <RetroTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
      case 'minimal':
      default:
        return <MinimalTemplate sections={sections} themeMode={themeMode} gradient={gradient} blogPosts={blogPosts} portfolioSlug={slug} portfolioTitle={title} portfolioOwnerEmail={ownerEmail} />;
    }
  };

  const themeColors = portfolio?.theme_colors as { themeMode?: string } | null;
  const themeMode = (themeColors?.themeMode as "light" | "dark") || "dark";

  return (
    <>
      {cursorEnabled && <CursorCharacter template={portfolio?.template} />}
      <CursorToggle 
        isEnabled={cursorEnabled} 
        onToggle={() => setCursorEnabled(!cursorEnabled)} 
        themeMode={themeMode}
      />
      {portfolio && <VisitorCounter portfolioId={portfolio.id} themeMode={themeMode} />}
      {renderTemplate()}
    </>
  );
};

export default Portfolio;

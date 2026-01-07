import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Download, Globe, X, Copy, Check, Package, FileCode, ExternalLink, Camera, FileImage } from "lucide-react";
import { toast } from "sonner";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

interface ExportOptionsProps {
  portfolioSlug: string;
  portfolioData?: any;
  sectionsData?: any[];
  isOpen: boolean;
  onClose: () => void;
}

export const ExportOptions = ({ portfolioSlug, portfolioData, sectionsData, isOpen, onClose }: ExportOptionsProps) => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [exportingScreenshot, setExportingScreenshot] = useState(false);
  const [exportingPDF, setExportingPDF] = useState(false);

  const portfolioUrl = `${window.location.origin}/p/${portfolioSlug}`;

  const copyToClipboard = async (text: string, item: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedItem(item);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const capturePortfolioScreenshot = async (): Promise<HTMLCanvasElement | null> => {
    // Find the portfolio preview iframe or content
    const previewFrame = document.querySelector('iframe[title="Preview"]') as HTMLIFrameElement;
    
    if (previewFrame?.contentDocument?.body) {
      try {
        const canvas = await html2canvas(previewFrame.contentDocument.body, {
          useCORS: true,
          allowTaint: true,
          scale: 2,
          scrollY: 0,
          scrollX: 0,
          windowHeight: previewFrame.contentDocument.body.scrollHeight,
          height: previewFrame.contentDocument.body.scrollHeight,
        });
        return canvas;
      } catch (e) {
        console.error("Failed to capture iframe:", e);
      }
    }
    
    // Fallback: capture the entire page if no iframe found
    const body = document.body;
    try {
      const canvas = await html2canvas(body, {
        useCORS: true,
        allowTaint: true,
        scale: 2,
      });
      return canvas;
    } catch (e) {
      console.error("Failed to capture page:", e);
      return null;
    }
  };

  const exportAsImage = async () => {
    setExportingScreenshot(true);
    try {
      toast.info("Opening portfolio in new tab for capture...");
      
      // Open portfolio in new window for proper rendering
      const newWindow = window.open(portfolioUrl, '_blank');
      
      if (!newWindow) {
        toast.error("Popup blocked! Please allow popups and try again.");
        setExportingScreenshot(false);
        return;
      }

      // Wait for window to load
      await new Promise<void>((resolve) => {
        newWindow.onload = () => {
          setTimeout(resolve, 2000); // Extra time for fonts/images
        };
        setTimeout(resolve, 5000); // Fallback timeout
      });

      try {
        const canvas = await html2canvas(newWindow.document.body, {
          useCORS: true,
          allowTaint: true,
          scale: 2,
          scrollY: 0,
          windowHeight: newWindow.document.body.scrollHeight,
          height: newWindow.document.body.scrollHeight,
          width: 1440,
        });

        // Convert to blob and download
        canvas.toBlob((blob) => {
          if (blob) {
            saveAs(blob, `${portfolioSlug || "portfolio"}-screenshot.png`);
            toast.success("Screenshot saved!");
          }
        }, "image/png");
        
        newWindow.close();
      } catch (captureError) {
        // Cross-origin restriction - provide alternative
        toast.info("Direct capture not available. Right-click on the page and select 'Save as...' or use browser screenshot tools.");
        newWindow.focus();
      }
    } catch (error) {
      console.error("Screenshot error:", error);
      toast.error("Failed to capture screenshot. Try using browser's built-in screenshot tool.");
    } finally {
      setExportingScreenshot(false);
    }
  };

  const exportAsPDF = async () => {
    setExportingPDF(true);
    try {
      toast.info("Generating PDF...");
      
      // Create a new window for proper rendering
      const newWindow = window.open(portfolioUrl, '_blank');
      
      if (!newWindow) {
        toast.error("Popup blocked! Please allow popups and try again.");
        setExportingPDF(false);
        return;
      }

      await new Promise<void>((resolve) => {
        newWindow.onload = () => setTimeout(resolve, 2000);
        setTimeout(resolve, 5000);
      });

      try {
        const canvas = await html2canvas(newWindow.document.body, {
          useCORS: true,
          allowTaint: true,
          scale: 2,
          scrollY: 0,
          windowHeight: newWindow.document.body.scrollHeight,
          height: newWindow.document.body.scrollHeight,
          width: 1440,
        });

        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [canvas.width / 2, canvas.height / 2]
        });

        pdf.addImage(imgData, 'JPEG', 0, 0, canvas.width / 2, canvas.height / 2);
        pdf.save(`${portfolioSlug || "portfolio"}.pdf`);
        
        toast.success("PDF saved!");
        newWindow.close();
      } catch (captureError) {
        toast.info("Direct PDF export not available. Use browser's Print to PDF feature (Ctrl/Cmd + P).");
        newWindow.focus();
      }
    } catch (error) {
      console.error("PDF error:", error);
      toast.error("Failed to generate PDF. Try using browser's Print to PDF.");
    } finally {
      setExportingPDF(false);
    }
  };

  const generateHTML = () => {
    const themeColors = portfolioData?.theme_colors || {};
    const themeMode = themeColors.themeMode || "dark";
    const gradient = themeColors.gradient || { from: "#1a1a2e", to: "#16213e" };
    
    const heroSection = sectionsData?.find(s => s.section_type === "hero");
    const aboutSection = sectionsData?.find(s => s.section_type === "about");
    const skillsSection = sectionsData?.find(s => s.section_type === "skills");
    const projectsSection = sectionsData?.find(s => s.section_type === "projects");
    const contactSection = sectionsData?.find(s => s.section_type === "contact");

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${heroSection?.content?.name || "My Portfolio"}</title>
  <meta name="description" content="${heroSection?.content?.tagline || "Personal Portfolio"}">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;900&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Inter', sans-serif;
      background: linear-gradient(180deg, ${gradient.from}, ${gradient.to});
      color: ${themeMode === "dark" ? "#fff" : "#1a1a2e"};
      min-height: 100vh;
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
    
    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 40px 20px;
    }
    .hero h1 {
      font-size: clamp(3rem, 8vw, 6rem);
      font-weight: 900;
      margin-bottom: 20px;
      background: linear-gradient(135deg, #a855f7, #ec4899, #06b6d4);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero p {
      font-size: 1.25rem;
      opacity: 0.8;
      margin-bottom: 30px;
    }
    .btn {
      display: inline-block;
      padding: 12px 24px;
      background: linear-gradient(135deg, #a855f7, #ec4899);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      transition: transform 0.2s;
    }
    .btn:hover { transform: translateY(-2px); }

    /* About */
    .about {
      padding: 80px 20px;
    }
    .about p {
      font-size: 1.25rem;
      line-height: 1.8;
      max-width: 800px;
      margin: 0 auto;
    }

    /* Skills */
    .skills {
      padding: 80px 20px;
    }
    .skills h2 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 40px;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      max-width: 1000px;
      margin: 0 auto;
    }
    .skill-card {
      background: ${themeMode === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"};
      padding: 20px;
      border-radius: 12px;
      border: 1px solid ${themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
    }
    .skill-name {
      font-weight: 600;
      margin-bottom: 10px;
    }
    .skill-bar {
      height: 8px;
      background: ${themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
      border-radius: 4px;
      overflow: hidden;
    }
    .skill-fill {
      height: 100%;
      background: linear-gradient(90deg, #a855f7, #ec4899);
      border-radius: 4px;
    }

    /* Projects */
    .projects {
      padding: 80px 20px;
    }
    .projects h2 {
      text-align: center;
      font-size: 2.5rem;
      margin-bottom: 40px;
    }
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .project-card {
      background: ${themeMode === "dark" ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"};
      border-radius: 16px;
      padding: 30px;
      border: 1px solid ${themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
    }
    .project-card h3 {
      font-size: 1.5rem;
      margin-bottom: 15px;
    }
    .project-card p {
      opacity: 0.8;
      margin-bottom: 20px;
    }
    .project-links a {
      color: #a855f7;
      text-decoration: none;
      margin-right: 15px;
    }

    /* Contact */
    .contact {
      padding: 80px 20px;
      text-align: center;
    }
    .contact h2 {
      font-size: 2.5rem;
      margin-bottom: 30px;
    }
    .contact-links {
      display: flex;
      gap: 15px;
      justify-content: center;
      flex-wrap: wrap;
    }
    .contact-link {
      padding: 12px 24px;
      background: ${themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
      border-radius: 8px;
      text-decoration: none;
      color: inherit;
      transition: background 0.2s;
    }
    .contact-link:hover {
      background: ${themeMode === "dark" ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)"};
    }

    /* Footer */
    footer {
      padding: 40px 20px;
      text-align: center;
      opacity: 0.6;
      border-top: 1px solid ${themeMode === "dark" ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
    }
  </style>
</head>
<body>
  <!-- Hero Section -->
  ${heroSection?.is_enabled ? `
  <section class="hero">
    <div>
      <h1>${heroSection.content?.name || "Hello"}</h1>
      <p>${heroSection.content?.tagline || ""}</p>
      <a href="#contact" class="btn">${heroSection.content?.cta_text || "Get in Touch"}</a>
    </div>
  </section>
  ` : ""}

  <!-- About Section -->
  ${aboutSection?.is_enabled && aboutSection.content?.bio ? `
  <section class="about container">
    <p>${aboutSection.content.bio}</p>
  </section>
  ` : ""}

  <!-- Skills Section -->
  ${skillsSection?.is_enabled && skillsSection.content?.items?.length > 0 ? `
  <section class="skills">
    <div class="container">
      <h2>Skills</h2>
      <div class="skills-grid">
        ${skillsSection.content.items.map((skill: any) => `
          <div class="skill-card">
            <div class="skill-name">${skill.name}</div>
            <div class="skill-bar">
              <div class="skill-fill" style="width: ${skill.level}%"></div>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>
  ` : ""}

  <!-- Projects Section -->
  ${projectsSection?.is_enabled && projectsSection.content?.items?.length > 0 ? `
  <section class="projects">
    <div class="container">
      <h2>Projects</h2>
      <div class="projects-grid">
        ${projectsSection.content.items.map((project: any) => `
          <div class="project-card">
            <h3>${project.name}</h3>
            <p>${project.description || ""}</p>
            <div class="project-links">
              ${project.link ? `<a href="${project.link}" target="_blank">Live Demo</a>` : ""}
              ${project.github ? `<a href="${project.github}" target="_blank">GitHub</a>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  </section>
  ` : ""}

  <!-- Contact Section -->
  ${contactSection?.is_enabled ? `
  <section id="contact" class="contact">
    <h2>Get in Touch</h2>
    <div class="contact-links">
      ${contactSection.content?.email ? `<a href="mailto:${contactSection.content.email}" class="contact-link">Email</a>` : ""}
      ${contactSection.content?.github ? `<a href="${contactSection.content.github}" target="_blank" class="contact-link">GitHub</a>` : ""}
      ${contactSection.content?.linkedin ? `<a href="${contactSection.content.linkedin}" target="_blank" class="contact-link">LinkedIn</a>` : ""}
      ${contactSection.content?.twitter ? `<a href="${contactSection.content.twitter}" target="_blank" class="contact-link">Twitter</a>` : ""}
      ${contactSection.content?.whatsapp ? `<a href="https://wa.me/${contactSection.content.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" class="contact-link">WhatsApp</a>` : ""}
    </div>
  </section>
  ` : ""}

  <footer>
    <p>Made with ❤️</p>
  </footer>
</body>
</html>`;
  };

  const downloadZip = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();
      
      // Add HTML file
      zip.file("index.html", generateHTML());
      
      // Add README
      zip.file("README.md", `# ${portfolioData?.title || "My Portfolio"}

## Deployment Instructions

### Vercel
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click "Add New" → "Project"
3. Drag and drop this folder or connect via Git
4. Click "Deploy"

### Netlify
1. Go to [netlify.com](https://netlify.com) and sign up/login
2. Drag and drop this folder to the deploy area
3. Your site is live!

### GitHub Pages
1. Create a new repository on GitHub
2. Upload these files to the repository
3. Go to Settings → Pages
4. Select your branch and save
5. Access at: https://yourusername.github.io/repo-name

## Files
- \`index.html\` - Your portfolio website (single-page, no build required)
- \`README.md\` - This file

## Customization
Edit the \`index.html\` file to customize content, colors, and styles.
`);

      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `${portfolioSlug || "portfolio"}.zip`);
      toast.success("Portfolio downloaded! Check your downloads folder.");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  const hostingOptions = [
    {
      name: "Vercel",
      icon: "▲",
      url: "https://vercel.com/new",
      description: "Best for modern web apps",
      steps: ["Sign up/login to Vercel", "Click 'Add New' → 'Project'", "Upload your ZIP folder contents", "Deploy!"]
    },
    {
      name: "Netlify",
      icon: "◆",
      url: "https://app.netlify.com/drop",
      description: "Drag & drop deployment",
      steps: ["Go to netlify.com/drop", "Drag your folder to the page", "Wait for deployment", "Get your live URL!"]
    },
    {
      name: "GitHub Pages",
      icon: "◉",
      url: "https://github.com/new",
      description: "Free hosting with GitHub",
      steps: ["Create a new GitHub repository", "Upload your files", "Enable GitHub Pages in Settings", "Access at username.github.io/repo"]
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-card border-2 border-border rounded-lg max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card z-10">
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Export & Publish
              </h2>
              <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Live URL */}
              <div className="bg-muted/50 p-4 rounded-lg">
                <label className="text-sm font-medium text-muted-foreground mb-2 block">
                  Your Live Portfolio URL
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={portfolioUrl}
                    readOnly
                    className="flex-1 bg-background border-2 border-border p-3 text-sm rounded font-mono"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => copyToClipboard(portfolioUrl, "url")}
                  >
                    {copiedItem === "url" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              {/* Screenshot & PDF Export */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-muted/30 p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-green-500/20 rounded-lg">
                      <Camera className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Screenshot</h3>
                      <p className="text-xs text-muted-foreground">Full-page PNG image</p>
                    </div>
                  </div>
                  <Button 
                    onClick={exportAsImage} 
                    disabled={exportingScreenshot}
                    variant="outline"
                    className="w-full"
                  >
                    <FileImage className="w-4 h-4 mr-2" />
                    {exportingScreenshot ? "Capturing..." : "Export as Image"}
                  </Button>
                </div>

                <div className="bg-muted/30 p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-red-500/20 rounded-lg">
                      <FileCode className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold">PDF Document</h3>
                      <p className="text-xs text-muted-foreground">Print-ready format</p>
                    </div>
                  </div>
                  <Button 
                    onClick={exportAsPDF} 
                    disabled={exportingPDF}
                    variant="outline"
                    className="w-full"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {exportingPDF ? "Generating..." : "Export as PDF"}
                  </Button>
                </div>
              </div>

              {/* Download Section */}
              <div className="bg-primary/10 p-5 rounded-lg border-2 border-primary/30">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">Download as ZIP</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Get a ready-to-deploy HTML file. No build steps required - just upload to any hosting platform!
                    </p>
                    <Button 
                      onClick={downloadZip} 
                      disabled={downloading}
                      className="w-full sm:w-auto"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {downloading ? "Preparing download..." : "Download Portfolio ZIP"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hosting Options */}
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <FileCode className="w-4 h-4" />
                  Deploy Your Portfolio
                </h3>
                <div className="grid gap-4">
                  {hostingOptions.map((option) => (
                    <div key={option.name} className="bg-muted/30 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{option.icon}</span>
                          <div>
                            <h4 className="font-semibold">{option.name}</h4>
                            <p className="text-sm text-muted-foreground">{option.description}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <a href={option.url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Open
                          </a>
                        </Button>
                      </div>
                      <ol className="text-sm space-y-1 text-muted-foreground pl-9">
                        {option.steps.map((step, i) => (
                          <li key={i} className="list-decimal">{step}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

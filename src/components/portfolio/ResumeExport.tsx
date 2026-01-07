import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { FileText, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";
import jsPDF from "jspdf";

interface Section {
  section_type: string;
  title: string;
  content: any;
  is_enabled: boolean;
}

interface ResumeExportProps {
  isOpen: boolean;
  onClose: () => void;
  portfolioTitle: string;
  sections: Section[];
  themeColors?: {
    primary?: string;
    secondary?: string;
  };
}

export const ResumeExport = ({
  isOpen,
  onClose,
  portfolioTitle,
  sections,
  themeColors,
}: ResumeExportProps) => {
  const [generating, setGenerating] = useState(false);

  const generatePDF = async () => {
    setGenerating(true);

    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - margin * 2;
      let yPos = margin;

      const primaryColor = themeColors?.primary || "#FF6B35";
      const hexToRgb = (hex: string) => {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
          ? {
              r: parseInt(result[1], 16),
              g: parseInt(result[2], 16),
              b: parseInt(result[3], 16),
            }
          : { r: 255, g: 107, b: 53 };
      };

      const rgb = hexToRgb(primaryColor);

      // Helper to check page break
      const checkPageBreak = (neededHeight: number) => {
        if (yPos + neededHeight > pageHeight - margin) {
          pdf.addPage();
          yPos = margin;
        }
      };

      // Title
      pdf.setFontSize(28);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(rgb.r, rgb.g, rgb.b);
      pdf.text(portfolioTitle, margin, yPos);
      yPos += 12;

      // Divider
      pdf.setDrawColor(rgb.r, rgb.g, rgb.b);
      pdf.setLineWidth(0.5);
      pdf.line(margin, yPos, pageWidth - margin, yPos);
      yPos += 10;

      // Hero/About Section
      const heroSection = sections.find(
        (s) => s.section_type === "hero" && s.is_enabled
      );
      const aboutSection = sections.find(
        (s) => s.section_type === "about" && s.is_enabled
      );

      if (heroSection) {
        pdf.setFontSize(12);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(60, 60, 60);

        if (heroSection.content.title) {
          pdf.setFont("helvetica", "bold");
          pdf.text(heroSection.content.title, margin, yPos);
          yPos += 6;
        }

        if (heroSection.content.subtitle) {
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(100, 100, 100);
          const subtitleLines = pdf.splitTextToSize(
            heroSection.content.subtitle,
            contentWidth
          );
          pdf.text(subtitleLines, margin, yPos);
          yPos += subtitleLines.length * 5 + 8;
        }
      }

      if (aboutSection?.content.bio) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("About", margin, yPos);
        yPos += 6;

        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(60, 60, 60);
        const bioLines = pdf.splitTextToSize(aboutSection.content.bio, contentWidth);
        pdf.text(bioLines, margin, yPos);
        yPos += bioLines.length * 4 + 8;
      }

      // Experience Section
      const experienceSection = sections.find(
        (s) => s.section_type === "experience" && s.is_enabled
      );

      if (experienceSection?.content.items?.length > 0) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Experience", margin, yPos);
        yPos += 8;

        experienceSection.content.items.forEach((item: any) => {
          checkPageBreak(25);

          pdf.setFontSize(11);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(40, 40, 40);
          pdf.text(item.title || "Position", margin, yPos);
          yPos += 5;

          pdf.setFontSize(10);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(80, 80, 80);
          const companyDate = `${item.company || ""} ${
            item.period ? `| ${item.period}` : ""
          }`;
          pdf.text(companyDate, margin, yPos);
          yPos += 5;

          if (item.description) {
            pdf.setTextColor(60, 60, 60);
            const descLines = pdf.splitTextToSize(item.description, contentWidth);
            pdf.text(descLines, margin, yPos);
            yPos += descLines.length * 4 + 6;
          } else {
            yPos += 4;
          }
        });
        yPos += 4;
      }

      // Projects Section
      const projectsSection = sections.find(
        (s) => s.section_type === "projects" && s.is_enabled
      );

      if (projectsSection?.content.items?.length > 0) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Projects", margin, yPos);
        yPos += 8;

        projectsSection.content.items.forEach((item: any) => {
          checkPageBreak(20);

          pdf.setFontSize(11);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(40, 40, 40);
          pdf.text(item.title || "Project", margin, yPos);
          yPos += 5;

          if (item.description) {
            pdf.setFontSize(10);
            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(60, 60, 60);
            const descLines = pdf.splitTextToSize(item.description, contentWidth);
            pdf.text(descLines, margin, yPos);
            yPos += descLines.length * 4 + 4;
          }

          if (item.technologies) {
            pdf.setFontSize(9);
            pdf.setTextColor(100, 100, 100);
            pdf.text(`Tech: ${item.technologies}`, margin, yPos);
            yPos += 6;
          }
          yPos += 2;
        });
        yPos += 4;
      }

      // Skills Section
      const skillsSection = sections.find(
        (s) => s.section_type === "skills" && s.is_enabled
      );

      if (skillsSection?.content.items?.length > 0) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Skills", margin, yPos);
        yPos += 8;

        const skillsByCategory = skillsSection.content.items.reduce(
          (acc: any, skill: any) => {
            const category = skill.category || "General";
            if (!acc[category]) acc[category] = [];
            acc[category].push(skill.name);
            return acc;
          },
          {}
        );

        Object.entries(skillsByCategory).forEach(([category, skills]) => {
          checkPageBreak(12);
          pdf.setFontSize(10);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(60, 60, 60);
          pdf.text(category, margin, yPos);
          yPos += 5;

          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(80, 80, 80);
          const skillsText = (skills as string[]).join(" • ");
          const skillLines = pdf.splitTextToSize(skillsText, contentWidth);
          pdf.text(skillLines, margin, yPos);
          yPos += skillLines.length * 4 + 4;
        });
        yPos += 4;
      }

      // Education Section
      const educationSection = sections.find(
        (s) => s.section_type === "education" && s.is_enabled
      );

      if (educationSection?.content.items?.length > 0) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Education", margin, yPos);
        yPos += 8;

        educationSection.content.items.forEach((item: any) => {
          checkPageBreak(15);

          pdf.setFontSize(11);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(40, 40, 40);
          pdf.text(item.degree || "Degree", margin, yPos);
          yPos += 5;

          pdf.setFontSize(10);
          pdf.setFont("helvetica", "normal");
          pdf.setTextColor(80, 80, 80);
          const schoolYear = `${item.school || ""} ${
            item.year ? `| ${item.year}` : ""
          }`;
          pdf.text(schoolYear, margin, yPos);
          yPos += 8;
        });
        yPos += 4;
      }

      // Certifications Section
      const certificationsSection = sections.find(
        (s) => s.section_type === "certifications" && s.is_enabled
      );

      if (certificationsSection?.content.items?.length > 0) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Certifications", margin, yPos);
        yPos += 8;

        certificationsSection.content.items.forEach((item: any) => {
          checkPageBreak(12);

          pdf.setFontSize(10);
          pdf.setFont("helvetica", "bold");
          pdf.setTextColor(40, 40, 40);
          pdf.text(item.name || "Certification", margin, yPos);

          if (item.issuer || item.year) {
            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(80, 80, 80);
            const issuerYear = `${item.issuer || ""} ${
              item.year ? `(${item.year})` : ""
            }`;
            pdf.text(` - ${issuerYear}`, margin + pdf.getTextWidth(item.name || "Certification") + 2, yPos);
          }
          yPos += 6;
        });
        yPos += 4;
      }

      // Contact Section
      const contactSection = sections.find(
        (s) => s.section_type === "contact" && s.is_enabled
      );

      if (contactSection) {
        checkPageBreak(20);
        pdf.setFontSize(14);
        pdf.setFont("helvetica", "bold");
        pdf.setTextColor(rgb.r, rgb.g, rgb.b);
        pdf.text("Contact", margin, yPos);
        yPos += 8;

        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(60, 60, 60);

        if (contactSection.content.email) {
          pdf.text(`Email: ${contactSection.content.email}`, margin, yPos);
          yPos += 5;
        }
        if (contactSection.content.phone) {
          pdf.text(`Phone: ${contactSection.content.phone}`, margin, yPos);
          yPos += 5;
        }
        if (contactSection.content.location) {
          pdf.text(`Location: ${contactSection.content.location}`, margin, yPos);
          yPos += 5;
        }
        if (contactSection.content.linkedin) {
          pdf.text(`LinkedIn: ${contactSection.content.linkedin}`, margin, yPos);
          yPos += 5;
        }
        if (contactSection.content.github) {
          pdf.text(`GitHub: ${contactSection.content.github}`, margin, yPos);
          yPos += 5;
        }
        if (contactSection.content.website) {
          pdf.text(`Website: ${contactSection.content.website}`, margin, yPos);
        }
      }

      // Save PDF
      const fileName = `${portfolioTitle.replace(/[^a-zA-Z0-9]/g, "_")}_Resume.pdf`;
      pdf.save(fileName);
      toast.success("Resume downloaded successfully!");
      onClose();
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Export Resume/CV
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
            Generate a professional PDF resume from your portfolio data. The resume
            will include your experience, projects, skills, education, and contact
            information.
          </p>

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <h4 className="font-medium text-sm">Included Sections:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              {sections
                .filter((s) => s.is_enabled)
                .map((s) => (
                  <li key={s.section_type} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {s.title || s.section_type}
                  </li>
                ))}
            </ul>
          </div>

          <Button
            onClick={generatePDF}
            disabled={generating}
            className="w-full"
            size="lg"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                <Download className="w-4 h-4 mr-2" />
                Download PDF Resume
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

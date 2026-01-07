import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

interface Section {
  id: string;
  section_type: string;
  title: string;
  is_enabled: boolean;
}

interface SortableSectionItemProps {
  section: Section;
  isActive: boolean;
  sectionIcon: string;
  onClick: () => void;
  onToggle: (e: React.MouseEvent) => void;
}

export const SortableSectionItem = ({
  section,
  isActive,
  sectionIcon,
  onClick,
  onToggle,
}: SortableSectionItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={`flex items-center gap-3 p-3 cursor-pointer transition-all border-2 rounded-lg ${
        isActive
          ? "border-primary bg-primary/10"
          : "border-transparent hover:bg-muted"
      } ${isDragging ? "shadow-lg bg-card" : ""}`}
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing touch-none"
        onClick={(e) => e.stopPropagation()}
      >
        <GripVertical className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
      </div>
      <span className="text-xl">{sectionIcon}</span>
      <span className="font-body text-sm flex-1 truncate">{section.title}</span>
      <button
        onClick={onToggle}
        className={`w-8 h-5 rounded-full transition-colors flex-shrink-0 ${
          section.is_enabled ? "bg-primary" : "bg-muted-foreground/30"
        }`}
      >
        <div
          className={`w-4 h-4 rounded-full bg-background transition-transform ${
            section.is_enabled ? "translate-x-3.5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
};

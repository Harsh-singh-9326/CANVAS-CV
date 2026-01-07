// Color manipulation and contrast calculation utilities

/**
 * Convert hex color to RGB values
 */
export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

/**
 * Calculate relative luminance of a color
 * Based on WCAG 2.1 formula
 */
export const getLuminance = (r: number, g: number, b: number): number => {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    c = c / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
};

/**
 * Determine if text should be light or dark based on background color
 * Returns "light" for light text (on dark bg) or "dark" for dark text (on light bg)
 */
export const getContrastTextColor = (bgColor: string): "light" | "dark" => {
  const rgb = hexToRgb(bgColor);
  if (!rgb) return "light"; // Default to light text
  
  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);
  return luminance > 0.179 ? "dark" : "light";
};

/**
 * Get actual text color value based on contrast
 */
export const getTextColorForBackground = (bgColor: string): string => {
  return getContrastTextColor(bgColor) === "light" ? "#ffffff" : "#1a1a1a";
};

/**
 * Get muted text color value based on contrast
 */
export const getMutedTextColorForBackground = (bgColor: string): string => {
  return getContrastTextColor(bgColor) === "light" ? "#a0a0a0" : "#666666";
};

/**
 * Generate gradient CSS
 */
export const generateGradientCSS = (from: string, to: string, angle: number = 135): string => {
  return `linear-gradient(${angle}deg, ${from}, ${to})`;
};

/**
 * Blend two colors for intermediate shades
 */
export const blendColors = (color1: string, color2: string, ratio: number = 0.5): string => {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return color1;
  
  const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * ratio);
  const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * ratio);
  const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * ratio);
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
};

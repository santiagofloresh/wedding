/**
 * Wedding theme color palette
 */
export const colors = {
  primary: "#8a6d5d", // Main brown color
  secondary: "#faf7f3", // Light cream background
  accent: "#b3a093", // Darker brown for RSVP section
  white: "#ffffff",
  black: "#000000",
  border: "#e9e1d8", // Light border color
}

/**
 * Theme configuration for consistent styling
 */
export const theme = {
  colors,

  // Text colors for different backgrounds
  text: {
    onLight: colors.primary,
    onDark: colors.white,
  },

  // Background styles
  backgrounds: {
    main: colors.secondary,
    alternate: colors.white,
    accent: colors.accent,
  },

  // Border styles
  borders: {
    light: `1px solid ${colors.border}`,
  },

  // Shadow styles
  shadows: {
    sm: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
    xl: "shadow-xl",
  },

  // Animation durations
  animation: {
    fast: "300ms",
    medium: "500ms",
    slow: "700ms",
  },

  // Rounded corners
  borderRadius: {
    sm: "rounded-md",
    md: "rounded-lg",
    lg: "rounded-xl",
    full: "rounded-full",
  },
}

/**
 * Helper function to get theme-consistent class names
 */
export function getThemeClasses(type: "button" | "section" | "card" | "heading"): string {
  switch (type) {
    case "button":
      return `border-${colors.primary} text-${colors.primary} hover:bg-${colors.primary} hover:text-white transition-colors duration-300`
    case "section":
      return `w-full py-16 px-4 relative overflow-hidden`
    case "card":
      return `bg-white p-8 rounded-lg border border-[${colors.border}] shadow-sm transition-all duration-500 hover:shadow-md`
    case "heading":
      return `text-2xl md:text-3xl font-serif text-[${colors.primary}] mb-6`
    default:
      return ""
  }
}


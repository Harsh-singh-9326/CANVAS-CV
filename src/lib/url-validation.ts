/**
 * Validates if a URL is safe to use in href attributes.
 * Only allows http:, https:, and mailto: protocols to prevent XSS attacks.
 */
export const isSafeUrl = (url: string | undefined | null): boolean => {
  if (!url || typeof url !== 'string') return false;
  
  try {
    const parsed = new URL(url, window.location.origin);
    return ['http:', 'https:', 'mailto:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

/**
 * Validates if an image URL is safe to use in src attributes.
 * Only allows http: and https: protocols.
 */
export const isSafeImageUrl = (url: string | undefined | null): boolean => {
  if (!url || typeof url !== 'string') return false;
  
  try {
    const parsed = new URL(url, window.location.origin);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch {
    return false;
  }
};

/**
 * Validates if an email is safe to use in mailto: links.
 * Basic validation to prevent injection attacks.
 */
export const isSafeEmail = (email: string | undefined | null): boolean => {
  if (!email || typeof email !== 'string') return false;
  
  // Basic email format check - no javascript: or other dangerous content
  const emailRegex = /^[^\s@<>'"()]+@[^\s@<>'"()]+\.[^\s@<>'"()]+$/;
  return emailRegex.test(email) && !email.includes('javascript:');
};

/**
 * AI Tool Route & Redirection Configuration
 * Points directly to the deployed / local Voice Agent CRM Portal.
 */

export const AI_TOOL_BASE_URL =
  (import.meta.env.VITE_AI_TOOL_URL as string | undefined)?.replace(/\/+$/, '') ||
  'http://localhost:3000';

/**
 * Builds destination URL for the AI Tool login page.
 */
export function getLoginUrl(plan?: string): string {
  const url = new URL(`${AI_TOOL_BASE_URL}/login`);
  if (plan) {
    url.searchParams.set('plan', plan);
  }
  return url.toString();
}

/**
 * Builds destination URL for the AI Tool signup / get-started page.
 */
export function getSignupUrl(plan?: string, price?: string): string {
  const url = new URL(`${AI_TOOL_BASE_URL}/signup`);
  if (plan) {
    url.searchParams.set('plan', plan);
  }
  if (price) {
    url.searchParams.set('price', price);
  }
  return url.toString();
}

/**
 * Builds destination URL for the AI Tool main app / entry page (e.g. dashboard).
 */
export function getAppUrl(path: string = 'dashboard', plan?: string): string {
  const cleanPath = path.replace(/^\/+/, '');
  const url = new URL(`${AI_TOOL_BASE_URL}/${cleanPath}`);
  if (plan) {
    url.searchParams.set('plan', plan);
  }
  return url.toString();
}

/**
 * Direct navigation helper to seamlessly navigate to the AI Tool.
 */
export function redirectToAiTool(url: string, newTab: boolean = false): void {
  if (typeof window === 'undefined') return;
  if (newTab) {
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    window.location.href = url;
  }
}

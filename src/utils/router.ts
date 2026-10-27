import { useState, useEffect, useCallback } from 'react';

// Custom event name for programmatic navigation
const NAVIGATION_EVENT = 'app:navigate';

export function scrollToHashTarget(hash: string): boolean {
  const cleanId = hash.replace(/^#/, '');
  if (!cleanId) return false;

  // Check target IDs and common aliases
  const targetIds = [
    cleanId,
    cleanId === 'subscriptions' || cleanId === 'subscription' ? 'pricing' : null,
    cleanId === 'pricing' ? 'subscriptions' : null,
  ].filter(Boolean) as string[];

  for (const id of targetIds) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      return true;
    }
  }

  try {
    const selEl = document.querySelector(hash.startsWith('#') ? hash : `#${hash}`);
    if (selEl) {
      selEl.scrollIntoView({ behavior: 'smooth' });
      return true;
    }
  } catch {
    // Ignore any invalid CSS selector syntax
  }

  return false;
}

export function navigate(path: string, hash?: string) {
  const normalizedHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
  const fullUrl = normalizedHash ? `${path}${normalizedHash}` : path;

  window.history.pushState(null, '', fullUrl);
  window.dispatchEvent(new CustomEvent(NAVIGATION_EVENT, { detail: { path, hash: normalizedHash } }));

  if (!normalizedHash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    // Attempt immediate scroll
    if (!scrollToHashTarget(normalizedHash)) {
      // Schedule retries while React completes page transition & mounting
      [50, 150, 300, 500].forEach((delay) => {
        setTimeout(() => {
          scrollToHashTarget(normalizedHash);
        }, delay);
      });
    }
  }
}

export function usePathRouter() {
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);
  const [currentHash, setCurrentHash] = useState<string>(() => window.location.hash);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
      setCurrentHash(window.location.hash);
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener(NAVIGATION_EVENT, handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener(NAVIGATION_EVENT, handleLocationChange);
    };
  }, []);

  const goTo = useCallback((path: string, hash?: string) => {
    navigate(path, hash);
  }, []);

  return { currentPath, currentHash, navigate: goTo };
}

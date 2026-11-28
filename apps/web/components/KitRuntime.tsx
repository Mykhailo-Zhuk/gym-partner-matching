'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

declare global {
  interface Window {
    __kitBooted?: boolean;
  }
}

export default function KitRuntime() {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;
    const loadModule = (url: string) =>
      new Function('u', 'return import(u)')(url) as Promise<{
        default?: { init?: () => void };
      }>;

    async function boot() {
      // Preserve m-enter and mo-js only when JS is enabled (never statically on <html>)
      document.documentElement.classList.add('m-enter', 'mo-js');
      try {
        const sys = await loadModule('/assets/system.js');
        if (cancelled) return;
        if (window.__kitBooted && sys?.default?.init) {
          sys.default.init();
        }
        const [, lay] = await Promise.all([
          loadModule('/assets/motion/motion.js'),
          loadModule('/assets/layout/layout.js'),
        ]);
        if (cancelled) return;
        if (window.__kitBooted && lay?.default?.init) {
          lay.default.init();
        }
        window.__kitBooted = true;
      } catch (err) {
        console.warn('KitRuntime:', err);
      }
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}

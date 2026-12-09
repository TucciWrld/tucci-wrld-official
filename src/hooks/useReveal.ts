import { useEffect } from 'react';

/**
 * Reveal-on-scroll for `[data-reveal]` elements.
 *
 * Runs once per page, reveals what is already on screen, observes the rest and
 * watches the DOM so feed rows that arrive later are shown immediately. A
 * safety timeout reveals everything, so content can never stay invisible.
 */
export function useReveal() {
  useEffect(() => {
    const seen = new WeakSet<Element>();
    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  reveal(entry.target);
                  observer?.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.06, rootMargin: '0px 0px -4% 0px' },
          )
        : null;

    const reveal = (el: Element) => {
      el.classList.remove('reveal-hidden');
      el.classList.add('reveal-visible');
    };

    const collect = (eager: boolean) => {
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);

        if (eager || !observer) {
          el.classList.remove('reveal-hidden');
          reveal(el);
          return;
        }

        el.classList.add('reveal-hidden');
        const rect = el.getBoundingClientRect();
        const inView = rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
        if (inView) {
          requestAnimationFrame(() => reveal(el));
          return;
        }
        observer.observe(el);
      });
    };

    collect(false);
    const firstFrame = requestAnimationFrame(() => collect(false));

    const mutations = new MutationObserver(() => collect(true));
    mutations.observe(document.body, { childList: true, subtree: true });

    const fallback = window.setTimeout(() => {
      document.querySelectorAll('[data-reveal]').forEach(reveal);
    }, 2000);

    return () => {
      cancelAnimationFrame(firstFrame);
      observer?.disconnect();
      mutations.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}

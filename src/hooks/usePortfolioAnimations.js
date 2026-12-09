import { useEffect } from 'react';

export default function usePortfolioAnimations() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!('IntersectionObserver' in window) || !Element.prototype.animate) return undefined;

    const animations = new Set();

    function reveal(element, delay = 0, duration = 430) {
      const animation = element.animate([
        { opacity: 0.9, transform: 'translate(var(--reveal-x, 0px), 14px)' },
        { opacity: 1, transform: 'translate(0, 0)' },
      ], { duration, delay, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'backwards' });
      animations.add(animation);
      animation.finished.then(
        () => animations.delete(animation),
        () => animations.delete(animation),
      );
    }

    function handleEntries(entries, observer) {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting || intersectionRatio < observer.thresholds[0]) continue;
        observer.unobserve(target);
        if (!motion.matches || target.contains(document.activeElement)) continue;

        if (target.hasAttribute('data-reveal-letters')) {
          const afterEntry = target.dataset.revealLetters === 'after-entry';
          const step = afterEntry ? 50 : 24;
          const duration = afterEntry ? 540 : 430;
          target.querySelectorAll('[data-reveal-letter]').forEach((letter, index) => {
            reveal(letter, index * step, duration);
          });
        } else {
          reveal(target);
        }
      }
    }

    const observer = new IntersectionObserver(handleEntries, { threshold: 0.12 });
    const headingObserver = new IntersectionObserver(handleEntries, {
      rootMargin: '0px 0px -96px 0px',
      threshold: 0.95,
    });

    const cancelAnimations = () => {
      for (const animation of animations) animation.cancel();
    };
    document.querySelectorAll('[data-reveal], [data-reveal-letters]').forEach((element) => {
      if (element.dataset.revealLetters === 'after-entry') headingObserver.observe(element);
      else observer.observe(element);
    });
    motion.addEventListener('change', cancelAnimations);

    return () => {
      observer.disconnect();
      headingObserver.disconnect();
      motion.removeEventListener('change', cancelAnimations);
      cancelAnimations();
    };
  }, []);
}

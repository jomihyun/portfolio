import { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function usePortfolioAnimations() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.loading-bar__progress', {
        width: '100%',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 1 },
      });

      gsap.timeline({
        scrollTrigger: { trigger: '.home', pin: true, start: 'top top', end: '+=2000', scrub: 1 },
      })
        .to('.home__bg', { scale: 1.3 })
        .fromTo('.home__text', { opacity: 0 }, { opacity: 1, delay: 0.2 })
        .to('.header', { y: 0 }, '<');

      gsap.fromTo('.about .skills__list',
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1,
          scrollTrigger: {
            trigger: '.about .skills__list',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

      const mm = gsap.matchMedia();
      mm.add('(max-width: 700px)', () => {
        gsap.fromTo('.profile__bg-text', { x: '-100%', opacity: 0 }, {
          x: '5%', opacity: 1, ease: 'power2.out',
          scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
      mm.add('(min-width: 701px)', () => {
        gsap.fromTo('.profile__bg-text', { x: '-100%', opacity: 0 }, {
          x: '30%', opacity: 1, ease: 'power2.out',
          scrollTrigger: { trigger: '.profile', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      gsap.utils.toArray('.work-card').forEach((card, index) => {
        const bgText = card.querySelector('.work-card__bg-text');
        if (!bgText) return;
        gsap.fromTo(bgText, { x: index % 2 === 0 ? '-100%' : '100%', opacity: 0 }, {
          x: '0%', opacity: 1, ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });

    return () => ctx.revert();
  }, []);
}

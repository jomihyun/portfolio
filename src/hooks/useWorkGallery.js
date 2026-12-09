import { useEffect, useRef, useState } from 'react';

export default function useWorkGallery() {
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const moveRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const stage = stageRef.current;
    const sticky = stage.firstElementChild;
    const heading = sticky.firstElementChild;
    const viewport = viewportRef.current;
    const rail = viewport.firstElementChild;
    const cards = Array.from(rail.children);
    const desktop = window.matchMedia('(min-width: 58rem) and (min-height: 39rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pinned = false;
    let frame = 0;
    let lastEdges = null;

    const maxScroll = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const stickyTop = () => parseFloat(getComputedStyle(sticky).top) || 0;
    const clampOffset = (value) => Math.max(0, Math.min(maxScroll(), value));
    const cardOffset = (card) => clampOffset(card.getBoundingClientRect().left - viewport.getBoundingClientRect().left + viewport.scrollLeft);
    const verticalPosition = () => clampOffset(stickyTop() - stage.getBoundingClientRect().top);

    function updateEdges() {
      const start = viewport.scrollLeft < 2;
      const end = maxScroll() - viewport.scrollLeft < 2;
      if (lastEdges?.start === start && lastEdges.end === end) return;
      lastEdges = { start, end };
      setEdges(lastEdges);
    }

    function syncPosition() {
      frame = 0;
      if (pinned) viewport.scrollLeft = verticalPosition();
      updateEdges();
    }

    function scheduleSync() {
      if (!frame) frame = window.requestAnimationFrame(syncPosition);
    }

    function measure() {
      pinned = desktop.matches && maxScroll() > 1;
      stage.toggleAttribute('data-pinned', pinned);
      stage.style.setProperty('--work-heading-height', `${heading.offsetHeight}px`);
      stage.style.setProperty('--work-stage-height', pinned ? `${sticky.offsetHeight + maxScroll()}px` : '0px');
      scheduleSync();
    }

    function scrollToCard(offset, behavior) {
      if (pinned) {
        window.scrollTo({
          top: window.scrollY + stage.getBoundingClientRect().top - stickyTop() + offset,
          behavior,
        });
      } else {
        viewport.scrollTo({ left: offset, behavior });
      }
    }

    function revealFocusedCard(event) {
      if (!pinned) return;
      const card = event.target.closest('.work-card');
      if (!card) return;
      const position = verticalPosition();
      const offset = cardOffset(card);
      if (offset < position - 2 || offset + card.offsetWidth > position + viewport.clientWidth + 2) {
        scrollToCard(offset, 'instant');
      }
    }

    moveRef.current = (direction) => {
      const position = pinned ? verticalPosition() : viewport.scrollLeft;
      const offsets = cards.map(cardOffset);
      const next = direction > 0
        ? offsets.find((offset) => offset > position + 4) ?? maxScroll()
        : offsets.findLast((offset) => offset < position - 4) ?? 0;
      scrollToCard(next, reduceMotion.matches ? 'instant' : 'smooth');
    };

    const resize = new ResizeObserver(measure);
    resize.observe(sticky);
    resize.observe(heading);
    resize.observe(viewport);
    resize.observe(rail);
    desktop.addEventListener('change', measure);
    window.addEventListener('scroll', scheduleSync, { passive: true });
    viewport.addEventListener('scroll', updateEdges, { passive: true });
    viewport.addEventListener('focusin', revealFocusedCard);
    measure();

    return () => {
      resize.disconnect();
      window.cancelAnimationFrame(frame);
      desktop.removeEventListener('change', measure);
      window.removeEventListener('scroll', scheduleSync);
      viewport.removeEventListener('scroll', updateEdges);
      viewport.removeEventListener('focusin', revealFocusedCard);
      stage.removeAttribute('data-pinned');
      stage.style.removeProperty('--work-stage-height');
      stage.style.removeProperty('--work-heading-height');
      moveRef.current = null;
    };
  }, []);

  return { stageRef, viewportRef, edges, move: (direction) => moveRef.current?.(direction) };
}

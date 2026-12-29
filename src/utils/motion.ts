import type React from 'react';
import { useEffect } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Updates --mx and --my CSS variables on a card for an Animorio-style cursor spotlight glow.
 */
export function handleSpotlightMove(e: React.PointerEvent<HTMLElement>): void {
  if (prefersReducedMotion()) return;
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  target.style.setProperty('--mx', `${x}px`);
  target.style.setProperty('--my', `${y}px`);
}

/**
 * Subtle 3D tilt + spotlight tracking for showcase & combo cards.
 */
export function handleCardTiltMove(e: React.PointerEvent<HTMLElement>, maxTilt = 3.5): void {
  handleSpotlightMove(e);
  if (prefersReducedMotion() || e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const px = (e.clientX - rect.left) / rect.width - 0.5;
  const py = (e.clientY - rect.top) / rect.height - 0.5;
  const rx = (-py * maxTilt * 2).toFixed(2);
  const ry = (px * maxTilt * 2).toFixed(2);
  el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
}

export function resetCardTilt(e: React.PointerEvent<HTMLElement>): void {
  e.currentTarget.style.transform = '';
}

/**
 * Observes elements marked with [data-reveal] and adds `.is-visible` when scrolled into view.
 * Safe fallback: if IntersectionObserver is unavailable, reveals immediately.
 */
export function useScrollReveals(depKey: string): void {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (nodes.length === 0) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        node.classList.add('is-visible');
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [depKey]);
}

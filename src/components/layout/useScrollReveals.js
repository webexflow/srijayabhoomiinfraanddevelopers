import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './scroll-reveals.css';

const revealTargets = [
  'h2',
  'h2 + p',
  '.ventures-hero__lead',
  '.venture-section__desc',
  '.about-hero__lead',
  '.contact-info-col__lead',
  '.venture-card',
  '.site-photo:not(.venture-card .site-photo)',
].join(', ');

export default function useScrollReveals(mainRef) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !mainRef.current) return;

    const targets = mainRef.current.querySelectorAll(revealTargets);
    const revealInset = 48;
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
        if (isIntersecting && target.hasAttribute('data-reveal-pending')) {
          target.removeAttribute('data-reveal-pending');
          target.setAttribute('data-scroll-revealed', '');
        } else if (!isIntersecting && rootBounds && boundingClientRect.top >= rootBounds.bottom) {
          target.removeAttribute('data-scroll-revealed');
          target.setAttribute('data-reveal-pending', '');
        }
      }
    }, { rootMargin: '0px 0px -' + revealInset + 'px 0px' });

    for (const target of targets) {
      if (target.getBoundingClientRect().top >= window.innerHeight - revealInset) {
        target.setAttribute('data-reveal-pending', '');
      }
      observer.observe(target);
    }

    return () => {
      observer.disconnect();
      for (const target of targets) {
        target.removeAttribute('data-reveal-pending');
        target.removeAttribute('data-scroll-revealed');
      }
    };
  }, [mainRef, pathname, hash]);
}

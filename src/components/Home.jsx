import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import About from './About';
import Education from './Education';
import WorkExperience from './WorkExperience';
import PortfolioSections from './PortfolioSections';
import PreviousSideQuests from './PreviousSideQuests';
import SiteBackground from './SiteBackground';
import { getScroll } from './scrollMemory';
import './Home.css';

const sections = [
  ['projects', "things I've built"],
  ['activities', "things I've done"],
  ['writing', "things I've written"],
  ['time-machine', 'the Time Machine'],
];

function Home() {
  const { hash, key, state } = useLocation();
  const navigationType = useNavigationType();
  const restoreScroll = state?.restoreScroll || navigationType === 'POP';
  const homeScrollY = state?.homeScrollY;
  const homeRef = useRef(null);
  const [nextSection, setNextSection] = useState(null);

  useLayoutEffect(() => {
    if (homeScrollY !== undefined && !hash) {
      window.scrollTo({ top: homeScrollY, behavior: 'instant' });
    }
  }, [hash, homeScrollY, key]);

  useEffect(() => {
    if (homeScrollY !== undefined && !hash) return;
    const frame = requestAnimationFrame(() => {
      if (hash) {
        document.getElementById(hash.slice(1))?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      } else {
        window.scrollTo(0, restoreScroll ? getScroll('/') : 0);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, homeScrollY, key, restoreScroll]);

  useEffect(() => {
    const home = homeRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle('home-in-view', entry.isIntersecting);
      }
    }, { rootMargin: '72px 0px' });
    home.querySelectorAll(
      '.hero-title, .home-panels > section, '
      + '.portfolio-section:not(.time-machine), .time-machine > :is(h2, p), .time-portal',
    ).forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let timer;
    const restart = () => {
      setNextSection(null);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const visibleCutoff = window.innerHeight * 0.35;
        const next = sections.find(([id]) => {
          const section = document.getElementById(id);
          return section && section.getBoundingClientRect().top > visibleCutoff;
        });
        setNextSection(next ?? null);
      }, 2400);
    };
    restart();
    window.addEventListener('scroll', restart, { passive: true });
    window.addEventListener('resize', restart);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', restart);
      window.removeEventListener('resize', restart);
    };
  }, []);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = homeRef.current.querySelectorAll('.home-intro, .portfolio-section');
    let gestureStart = null;
    let previousY = window.scrollY;
    let touching = false;
    let timer;
    let snapFrame = null;

    const cancel = () => {
      gestureStart = null;
      touching = false;
      window.clearTimeout(timer);
      if (snapFrame !== null) cancelAnimationFrame(snapFrame);
      snapFrame = null;
    };

    const glide = (offset) => {
      const start = window.scrollY;
      const distance = Math.max(0, Math.min(start + offset,
        document.documentElement.scrollHeight - window.innerHeight)) - start;
      if (Math.abs(distance) < 2) return;
      const duration = Math.min(800, 600 + Math.abs(distance) * 0.4);
      const began = performance.now();
      const step = (now) => {
        if (motion.matches || document.querySelector('dialog[open]')) {
          cancel();
          return;
        }
        const progress = Math.min(1, (now - began) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        window.scrollTo({ top: start + distance * eased, behavior: 'instant' });
        snapFrame = progress < 1 ? requestAnimationFrame(step) : null;
      };
      snapFrame = requestAnimationFrame(step);
    };

    const settle = () => {
      const start = gestureStart;
      cancel();
      if (start === null || motion.matches || document.querySelector('dialog[open]')) return;
      const travel = window.scrollY - start;
      if (Math.abs(travel) < 2) return;

      const viewport = window.innerHeight;
      const midpoint = viewport / 2;
      const footer = document.querySelector('footer');
      if (footer && footer.getBoundingClientRect().top < viewport) return;

      for (const section of targets) {
        const { top, bottom, height } = section.getBoundingClientRect();
        if (top > midpoint || bottom < midpoint) continue;

        const fits = height <= viewport;
        const bottomOffset = bottom - viewport;
        const offset = fits
          ? top + (height - viewport) / 2
          : Math.abs(top) < Math.abs(bottomOffset) ? top : bottomOffset;
        const entered = top + travel > midpoint || bottom + travel < midpoint;
        const startOffset = offset + travel;
        const movedTowardRest = Math.abs(startOffset) >= 2 && travel * startOffset > 0;
        // Don't pull someone back when they're leaving a centered section.
        if ((entered || movedTowardRest) && Math.abs(offset) >= 2
          && (fits || Math.abs(offset) <= Math.min(56, viewport * 0.08))) {
          glide(offset);
        }
        break;
      }
    };

    const schedule = () => {
      window.clearTimeout(timer);
      if (!touching) timer = window.setTimeout(settle, 150);
    };

    const wheel = (event) => {
      if (event.ctrlKey || !event.deltaY) return;
      if (snapFrame !== null) cancel();
      gestureStart ??= previousY;
      schedule();
    };

    const startTouch = (event) => {
      cancel();
      touching = event.touches.length === 1;
      if (touching) gestureStart = window.scrollY;
    };

    const endTouch = () => {
      touching = false;
      if (gestureStart !== null) schedule();
    };

    const trackScroll = () => {
      previousY = window.scrollY;
      if (gestureStart !== null) schedule();
    };

    window.addEventListener('wheel', wheel, { passive: true });
    window.addEventListener('touchstart', startTouch, { passive: true });
    window.addEventListener('touchend', endTouch, { passive: true });
    window.addEventListener('touchcancel', endTouch, { passive: true });
    window.addEventListener('scroll', trackScroll, { passive: true });
    window.addEventListener('pointerdown', cancel, { passive: true });
    window.addEventListener('keydown', cancel);
    return () => {
      cancel();
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchstart', startTouch);
      window.removeEventListener('touchend', endTouch);
      window.removeEventListener('touchcancel', endTouch);
      window.removeEventListener('scroll', trackScroll);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancel);
    };
  }, [key]);

  return (
    <div className="home" id="top" ref={homeRef}>
      <SiteBackground />
      <div className="home-intro section-content">
        <header className="hero-content">
          <h1 className="hero-name">Meiling Mathur</h1>
          <p className="hero-title">developer and violinist, among other things</p>
        </header>
        <div className="home-overview">
          <div className="home-panels">
            <About />
            <section aria-labelledby="home-awards">
              <div className="home-panel-heading">
                <h2 id="home-awards">awards</h2>
              </div>
              <ul className="home-credentials home-awards-list">
                <li>
                  <h3>Health Technologies Winner - Penn Ignition</h3>
                  <p>Penn Engineering Council · Nov 2026</p>
                </li>
                <li>
                  <h3>Best Rookie Project - Contrary Gen AI Hackathon</h3>
                  <p>Contrary Gen AI Hackathon · Feb 2024</p>
                </li>
              </ul>
            </section>
            <section className="home-languages" aria-labelledby="home-languages">
              <h2 id="home-languages">languages</h2>
              <p>english <span aria-hidden="true">·</span> <span lang="zh">中文</span></p>
            </section>
          </div>
          <div className="home-panels">
            <Education />
            <WorkExperience />
          </div>
        </div>
      </div>
      <PortfolioSections />
      <PreviousSideQuests />
      {nextSection && (
        <Link to={`#${nextSection[0]}`} className="home-scroll-arrow" aria-label={`Scroll to ${nextSection[1]}`}>
          <ChevronDown className="scroll-arrow" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export default Home;

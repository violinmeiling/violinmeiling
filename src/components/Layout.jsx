// Layout.jsx
import { useEffect, useRef, useState } from "react";
import Footer from "./Footer";
import Navbar from "../Navbar";
import { Outlet, useLocation, useMatch, useNavigate } from "react-router-dom";
import { getScroll, saveScroll } from "./scrollMemory";
import './Archive.css';

export default function Layout() {
  const { pathname, state, key } = useLocation();
  const projectPage = useMatch('/pages/*');
  const navigate = useNavigate();
  const mainRef = useRef(null);
  const [leavingKey, setLeavingKey] = useState(null);
  const archive = pathname === '/highschool' ? 'tonka' : pathname === '/music' ? 'music' : null;
  const canAnimateExit = Boolean(archive || projectPage);
  const leaving = canAnimateExit && leavingKey === key;
  const exitAnimation = archive ? 'archive-exit' : 'project-exit';
  const entryClass = archive && state?.fromTimeMachine && !leaving ? ' archive-enter' : '';

  useEffect(() => {
    if (!archive) return;
    const main = mainRef.current;
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        target.classList.toggle('archive-revealed', isIntersecting);
      }
    }, { rootMargin: '-64px 0px' });

    main.classList.add('archive-reveal-ready');
    main.querySelectorAll('.archive-masthead, .archive-paper h2, [data-archive-reveal], .ensemble-card')
      .forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      main.classList.remove('archive-reveal-ready');
    };
  }, [archive]);

  function returnHome() {
    setLeavingKey(null);
    navigate('/', {
      replace: !archive,
      state: { restoreScroll: true, homeScrollY: getScroll('/') },
    });
  }

  function handleBackHome(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (leaving) return;
    saveScroll(pathname);
    if (!canAnimateExit || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      returnHome();
    } else {
      setLeavingKey(key);
    }
  }

  return (
    <>
      <Navbar onBackHome={handleBackHome} archiveLeaving={Boolean(archive && leaving)} />
      <div
        className={`app-shell${archive ? ` archive archive-${archive}` : ''}${entryClass}${leaving ? ` ${exitAnimation}` : ''}`}
        onAnimationEnd={(event) => {
          if (leaving && event.target === event.currentTarget && event.animationName === exitAnimation) {
            returnHome();
          }
        }}
      >
        <main ref={mainRef}>
          <Outlet />
        </main>
        {!projectPage && !archive && <Footer />}
      </div>
    </>
  );
}
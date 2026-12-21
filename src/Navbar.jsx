import { useEffect, useState } from "react";
import "./Navbar.css";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { saveScroll } from "./components/scrollMemory";

function Navbar({ onBackHome, archiveLeaving }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";
  const isArchive = location.pathname === "/music" || location.pathname === "/highschool";

  useEffect(() => {
    if (!isHome) return;
    const updatePosition = () => {
      const galaxy = document.getElementById("projects");
      setShowBackToTop(galaxy !== null && galaxy.getBoundingClientRect().top <= window.innerHeight * 0.35);
    };
    const handleScroll = () => {
      saveScroll("/");
      updatePosition();
    };
    updatePosition();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updatePosition);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isHome]);

  if (isHome) {
    return showBackToTop ? (
      <div className="floating-nav">
        <Link className="back-to-top" to="#top">back to top ↑</Link>
      </div>
    ) : null;
  }

  return !archiveLeaving && (
    <div className="floating-nav">
      <Link
        key={location.pathname}
        className={`back-to-top back-home${isArchive ? " archive-back" : ""}`}
        to="/"
        state={{ restoreScroll: true }}
        onClick={onBackHome}
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>back to home</span>
      </Link>
    </div>
  );
}

export default Navbar;
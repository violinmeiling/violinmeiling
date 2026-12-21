import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SiteBackground from '../components/SiteBackground';
import { getScroll } from '../components/scrollMemory';
import Bio from './Bio';
import Ensembles from './Ensembles';
import { MusicAwards, MusicRepertoire } from './MusicAwardsRepertoire';

export default function Music() {
  const { state } = useLocation();
  const restoreScroll = state?.restoreScroll;

  useEffect(() => {
    if (!restoreScroll) return;
    const frame = requestAnimationFrame(() => window.scrollTo(0, getScroll('/music')));
    return () => cancelAnimationFrame(frame);
  }, [restoreScroll]);

  return (
    <div className="archive-paper">
      <SiteBackground />
      <header className="archive-masthead">
        <p>
          once upon a time, this software developer wanted to go into music, so they bought the domain “violinmeiling” to use as their professional website.
          eventually, the software developer got older and decided to shift their focus toward other pursuits, so “violinmeiling” became a tech portfolio instead — with the story of how we got here.
        </p>
      </header>
      <div className="archive-columns">
        <Bio />
        <MusicAwards />
      </div>
      <Ensembles />
      <MusicRepertoire />
    </div>
  );
}

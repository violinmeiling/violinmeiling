import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SiteBackground from '../components/SiteBackground';
import { getScroll } from '../components/scrollMemory';
import HighSchoolOrganizations from './HighSchoolOrganizations';
import { HighSchoolAwards, HighSchoolCourses } from './HighSchoolAwardsCourses';

export default function HighSchool() {
  const { state } = useLocation();
  const restoreScroll = state?.restoreScroll;

  useEffect(() => {
    if (!restoreScroll) return;
    const frame = requestAnimationFrame(() => window.scrollTo(0, getScroll('/highschool')));
    return () => cancelAnimationFrame(frame);
  }, [restoreScroll]);

  return (
    <div className="archive-paper">
      <SiteBackground />
      <header className="archive-masthead">
        <h1>Minnetonka High School</h1>
        <p>2019 - 2023 · GPA: 4.65 | Summa cum laude</p>
      </header>
      <div className="archive-columns">
        <HighSchoolOrganizations />
        <HighSchoolAwards />
      </div>
      <HighSchoolCourses />
    </div>
  );
}

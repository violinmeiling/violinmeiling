import { useState } from 'react';
import { Clock, Hourglass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { saveScroll } from './scrollMemory';

const portals = [
  { path: '/highschool', id: 'highschool', title: 'go skippers!', Icon: Clock },
  { path: '/music', id: 'music', title: 'why "violinmeiling"?', Icon: Hourglass },
];

function PreviousSideQuests() {
  const [departing, setDeparting] = useState(null);
  const navigate = useNavigate();

  function visit(path) {
    saveScroll('/');
    navigate(path, { state: { fromTimeMachine: true } });
  }

  function depart(event, path) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (departing !== null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      visit(path);
    } else {
      setDeparting(path);
    }
  }

  return (
    <section className="portfolio-section section-content time-machine" id="time-machine" aria-labelledby="time-machine-title">
      <h2 id="time-machine-title">time machine</h2>
      <p>life before undergrad...</p>
      <div className="time-portals">
        {portals.map(({ path, id, title, Icon }) => (
          <Link key={id} to={path} id={id} className={`time-portal ${departing === path ? 'departing' : ''}`} onClick={(event) => depart(event, path)}>
            <Icon
              className={`time-icon time-icon-${id}`}
              aria-hidden="true"
              size={54}
              strokeWidth={1}
              onAnimationEnd={(event) => {
                if (departing === path && event.animationName === 'portal-turn') visit(path);
              }}
            />
            <div>
              <h3>{title}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default PreviousSideQuests;

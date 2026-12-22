import { Fragment, useState, useEffect, useRef } from 'react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProjectGalaxy from './ProjectGalaxy';

const projects = [
    {
      id: 1,
      title: 'Dewey',
      label: 'dewey',
      year: '2026',
      excerpt: "Led a design and development team building an AI-powered social reading platform for discovering, tracking, and sharing books. Scoped product requirements with founders and developed a mobile app using React Native, Expo, and Supabase, implementing LLM-powered book tagging, personalized ML and collaborative-filtering recommendations, onboarding, and social features. Deployed to test users for Penn Spark's Spring 2026 Project Showcase.",
      link: 'https://docs.google.com/presentation/d/1xdDaFzbXz49HziJmyBLRc23fKSy1aYOt2vkKBQatgIk/edit?usp=sharing',
      tags: ['product development', 'collaborative filtering', 'machine learning', 'full-stack mobile app'],
      award: 'Project Lead, Penn Spark',
      external: true,
      externalLink: 'https://docs.google.com/presentation/d/1xdDaFzbXz49HziJmyBLRc23fKSy1aYOt2vkKBQatgIk/edit?usp=sharing'
    },
    {
      id: 2,
      title: 'Penn Forward: Access, Affordability, and Value',
      label: 'penn forward',
      year: '2025',
      excerpt: 'Collaborated with the Access, Affordability, and Value Committee to develop university-wide initiatives addressing student affordability -> Penn Cost Calculator now in production',
      link: 'https://www.upenn.edu/pennforward',
      tags: ['higher education', 'strategic planning', 'policy'],
      award: 'Access, Affordability, and Value undergraduate committee member',
      external: true,
      externalLink: 'https://www.upenn.edu/pennforward'
    },
    {
      id: 3,
      title: 'Penn Museum: Into the Blue',
      label: 'into the blue',
      year: '2025',
      excerpt: "Developed a Next.js companion app for Penn Museum's Into the Blue exhibition, allowing visitors to photograph blue artifacts, generate digital stickers, and arrange them into custom, exportable stickerboards. The exhibition ran from 2025–2026 and reached 1,000+ visitors.",
      link: '/pages/blue',
      tags: ['next.js', 'react', 'computer vision'],
      award: 'Penn Museum',
      externalLink: 'https://penn.museum/sites/blue/'
    },
    {
      id: 4,
      title: 'Stride',
      label: 'stride',
      year: '2024',
      excerpt: 'Led design and development of a sustainable transportation app encouraging walking, biking, and SEPTA use through route recommendations, carbon savings tracking, and social challenges. Collaborated with Philadelphia community organizations to scope requirements and developed the mobile frontend using React Native and Expo.',
      link: '/pages/stride',
      tags: ['react native', 'expo', 'node.js', 'dynamodb', 'aws s3', 'google maps api'],
      award: 'Project Lead, Penn Spark'
    },
    {
      id: 5,
      title: 'My Health Passport',
      label: 'my health passport',
      year: '2024',
      excerpt: 'Developed a patient-managed healthcare portal centralizing medical records across providers, with Gemini-powered medication and test result summaries and emergency-ready health information access. Built for PennApps 2024.',
      link: '/pages/mhp',
      tags: ['mongodb', 'flask', 'python', 'propelauth', 'gemini'],
      award: '2024 PennApps Hackathon'
    },
    {
      id: 6,
      title: 'Application of generative image models to computer vision for identifying plant leaf diseases in aquaponics systems',
      label: 'lettuce plants',
      year: '2024',
      excerpt: 'Developed a computer vision model to identify lettuce leaf diseases in aquaponics systems for V-Plus Agritech. Evaluated generative adversarial networks (GANs) for synthetic image augmentation to improve model training.',
      link: '/pages/nus',
      tags: ['python', 'computer vision', 'gans', 'neural networks', 'machine learning'],
      award: 'Research Intern, National University of Singapore',
    },
    {
      id: 7,
      title: 'SquishModel',
      label: 'squishmodel',
      year: '2024',
      excerpt: "Built a web application that transforms user-uploaded images into interactive 3D models using photogrammetry. Integrated an image upload pipeline with Apple's iOS Object Capture and Amazon S3 for model generation and retrieval.",
      link: '/pages/squishmodel',
      tags: ['swift', 'ios object capture', 'three.js', 'aws s3', 'websockets'],
      award: 'Software developer, Penn Spark'
    },
    {
      id: 8,
      title: 'Spark Insight',
      label: 'spark insight',
      year: '2024',
      excerpt: 'Developed an AI-powered web application that matches students with relevant internship opportunities based on their resumes and career interests.',
      link: '/pages/sparkinsight',
      tags: ['python', 'nomic ai', 'natural language processing', 'data visualization'],
      award: 'Best Rookie Project - 2024 Contrary GenAI Hackathon hosted at the University of Pennsylvania'
    },
    {
      id: 9,
      title: 'HARK Website Design',
      label: 'hark',
      year: '2023 - 2024',
      excerpt: "Designed and developed a website for HARK, a nonprofit supporting Historically Black Colleges in Louisiana, Arkansas, and Texas, to host its 2024 virtual Southern Wit Writers' Conference. Conducted UX research, developed brand guidelines, and designed user flows.",
      link: '/pages/hark',
      tags: ['figma', 'ux design', 'branding'],
      award: 'Product Designer, Develop for Good',
      externalLink: 'https://fossil-plastic-e89.notion.site/HARK-Technical-Documentation-10ee3c9334418054b702f03d62414044'
    },
    {
      id: 10,
      title: 'Machine learning for detecting warning signs of carpal tunnel syndrome in violinists',
      label: 'carpal tunnel detector',
      year: '2022 - 2023',
      excerpt: "Developed a recurrent neural network to analyze violinists' electromyography (EMG) readings during performance and detect ergonomic stress on the median nerve associated with potential carpal tunnel syndrome.",
      link: '/pages/carpal-tunnel',
      tags: ['python', 'neural networks', 'biometric data'],
      award: '1st Place + State Qualifier – 2023 Twin Cities Regional Science Fair'
    },
    {
      id: 11,
      title: 'Natural Language Processing for human language mimicry',
      label: 'meilin-gpt',
      year: '2021 - 2022',
      excerpt: "Developed an NLP application using neural networks to mimic an individual's linguistic style in conversational interactions.",
      link: '/pages/chatbot',
      tags: ['python', 'natural language processing', 'neural networks'],
      award: 'State Winner – 2023 Minnesota Aspirations in Computing Award + Bausch and Lomb Honorary Science Award - University of Rochester',
    },
    {
      id: 12,
      title: 'Supporting English Language Learner students in the Writing Center',
      label: 'writing center',
      year: '2022',
      excerpt: 'Conducted a research study to determine the effectiveness and practicality of proposed ELL tutoring methods to improve the experiences of ELL writers in the Writing Center.',
      link: 'https://drive.google.com/file/d/1Zuh86caXKlvGb0ft74En23jFMPTXCFo2/view',
      tags: ['education research', 'language learning'],
      award: 'Inquiry Project, Minnetonka High School Writing Center',
      external: true
    },
    {
      id: 13,
      title: 'Autonomous Car',
      label: 'autonomous car',
      year: 'Nov 2026 – Dec 2026',
      excerpt: 'software and circuit design for localization, path planning, and goal scoring. built for meam 5100: design of mechatronic systems',
      tags: ['mechatronics', 'circuit design', 'path planning']
    },
    {
      id: 14,
      title: 'High-Altitude Balloon',
      label: 'high-altitude balloon',
      year: 'Sep 2025',
      excerpt: 'solar panels, ML-powered weather prediction model, plant seeds, and camera + sensor suite. flew ~100 miles from PA to NJ',
      tags: ['solar panels', 'machine learning', 'sensors']
    }
  ];

const pennActivities = [
  {
    id: 1,
    title: 'Penn Aerospace Club',
    role: 'Avionics Engineer / Executive Director / Flight Data and Research Engineer / High-Altitude Balloon Director',
    link: 'https://aerospaceclub.seas.upenn.edu/',
    description: [
      {
        section: 'Avionics Engineer (2026 – Present)',
        bullets: ['Designing avbay for the High-Powered Rocketry team']
      },
      {
        section: 'Executive Director (May 2024 - May 2026 · 2 yrs 1 mo)',
        bullets: [
          'Led operations for four aircraft subteams of 150+ engineers, overseeing logistics, safety, sponsorship, outreach, and a $25K+ budget',
          'Re-established the club-wide Operations team in Fall 2025, leading sponsorship initiatives, industry mentorship, and professional development opportunities',
          'Organized industry speaker events, alumni panels, conferences, and networking opportunities in collaboration with Wharton Aerospace and other campus organizations',
          'Led Fall 2024 recruitment and marketing initiatives that increased applications by 33% year-over-year, reaching the highest applicant volume since the pandemic. Launched peer mentorship coffee chats'
        ]
      },
      {
        section: 'Flight Data and Research Engineer (Jan 2024 - Apr 2026 · 2 yrs 4 mos)',
        bullets: [
          'Developed Arduino software and integrated environmental sensors, solar cells, and onboard electronics for in-flight data collection',
          "Designed and conducted flight research investigating the effects of altitude on solar cell efficiency; presented findings at the American Meteorological Society's 2026 Symposium"
        ]
      },
      {
        section: 'High-Altitude Balloon Director (Aug 2024 - May 2025 · 10 mos)',
        bullets: [
          'Led a 20+ member engineering team through the design, preparation, and execution of two high-altitude balloon launches',
          'Managed team operations, including budgeting, procurement, logistics, FAA launch coordination, and project planning across multiple leads',
          "Led recruitment and marketing initiatives that increased applications by 22.5% year-over-year, achieving the team's highest applicant volume since the pandemic."
        ]
      }
    ],
    period: 'aug 2023 - present'
  },

  {
    id: 2,
    title: 'Penn Spark',
    role: 'President / Project Lead / Software Developer / Vice President External',
    link: 'https://pennspark.org/',
    description: [
      {
        section: 'President (Jun 2025 - Apr 2026 · 11 mos)',
        bullets: [
          'Led a 50+ member organization of software developers and product designers, overseeing semesterly client projects from scoping through delivery',
          'Established partnerships with startups, investors, and the City of Philadelphia to source client projects and create industry engagement opportunities',
          'Organized recruiting, speaker, and networking events featuring companies and startups, including Khosla Ventures and its portfolio companies',
          'Directed board operations, organizational strategy, and member recruitment'
        ]
      },
      {
        section: 'Project Lead (Sep 2024 - Apr 2026 · 1 yr 8 mos · Philadelphia, Pennsylvania, United States)',
        bullets: [
          'Led a six-person design and development team in building an AI-powered social reading app for startup Dewey; collaborated with founders to define product requirements and deploy to test users',
          'Led development of Stride, a sustainable transportation app for Philadelphia, partnering with the Delaware Valley Regional Planning Commission and Clean Air Council to identify user needs and inform product requirements'
        ]
      },
      {
        section: 'Software Developer (Feb 2024 - Apr 2026 · 2 yrs 3 mos)',
        bullets: [
          'Developed mobile applications using React Native and Expo, including an AI-powered social reading platform and a gamified sustainable transportation app',
          "Built interactive web experiences for Penn Museum's Into the Blue exhibition using Next.js, supporting an interactive scavenger hunt projected to reach 1,000+ visitors",
          "Developed a photogrammetry web application integrating an image-upload pipeline, Apple's iOS Object Capture, and Amazon S3 for 3D model generation and retrieval"
        ]
      },
      {
        section: 'Vice President External (Aug 2024 - May 2025 · 10 mos)',
        bullets: [
          'Led external partnerships, recruitment, marketing, and fundraising, generating $1,000+ in fundraising profit',
          'Established industry and alumni mentorship connections for project teams and piloted a product development track focused on community partnerships',
          'Developed corporate sponsorship materials and published monthly newsletters reaching 700+ readers'
        ]
      }
    ],
    period: 'feb 2024 - may 2026'
  },

  {
    id: 3,
    title: 'Advanced Cardiovascular Imaging Lab, University of Pennsylvania Perelman School of Medicine',
    role: 'Biomedical Researcher',
    link: 'https://www.med.upenn.edu/corlab/',
    description: [
      {
        section: 'Philadelphia, Pennsylvania',
        bullets: [
          'Developed an ML pipeline using CT segmentation to study the effects of GLP-1s on body composition; collected and processed over 400 patient records for cohort analysis. Abstract presented at the 2025 Pendergrass Symposium'
        ]
      }
    ],
    period: 'jan 2024 - apr 2026'
  },

  {
    id: 4,
    title: 'Student Committee on Undergraduate Education',
    role: 'Committee Chair - Diversity, Equity, and Inclusion',
    link: 'https://www.scue.org/',
    description: [
      {
        section: 'Committee Chair - Diversity, Equity, and Inclusion · Feb 2024 – May 2025',
        bullets: [
          'Led student advocacy initiatives addressing academic affordability, inclusive curricula, identity group funding, and international student research opportunities.',
          'Organized forums connecting students with university administrators to discuss DEI concerns and educational policy.',
          "Authored and published SCUE's 2025 White Paper, coordinating committee research and writing deliverables to present educational policy recommendations to university administration."
        ]
      }
    ],
    period: 'feb 2024 – may 2025'
  },

  {
    id: 5,
    title: 'West Philly Swing',
    role: 'Operations Director',
    link: 'https://westphillyswingers.my.canva.site/',
    description: [
      {
        section: 'Operations Director · Aug 2025 – Present',
        bullets: [
          'Manage operations, logistics, external communications, and event planning for a 20+ member swing dance troupe.',
          'Organize the Penn Intercollegiate Lindy Exchange, semesterly performances, and collaborations with regional swing dance communities.',
          'Choreograph and perform at campus and public events while participating in weekly lessons, rehearsals, and social dances.'
        ]
      }
    ],
    period: 'aug 2025 – present'
  },

  {
    id: 6,
    title: "34th Street Magazine, The Daily Pennsylvanian",
    role: 'Features Writer',
    link: 'https://www.34st.com/staff/meiling_mathur',
    description: [
      {
        section: '',
        bullets: [
          'Produced monthly long-form Feature articles for an audience of over 40,000 readers online and in-print',
          'Interviewed professionals, sourced stories, and collaborated with editors.'

        ]
      }
    ],
    period: 'sep 2023 – apr 2024'
  },
  {
    id: 7,
    title: "Schrödinger's Quartet, Penn Chamber",
    role: 'Violinist',
    description: [
      {
        section: '',
        bullets: [
          'Performed at recitals and campus events'
        ]
      }
    ],
    period: 'sep 2023 – apr 2026'
  },

  {
    id: 8,
    title: 'Access Engineering',
    role: 'Teaching Assistant',
    link: 'http://accessengineering.seas.upenn.edu/',
    description: [
      {
        section: '',
        bullets: [
          'Created and led weekly Materials Science Engineering labs for Philadelphia high school students'
        ]
      }
    ],
    period: 'feb 2024 - dec 2024'
  },

  {
    id: 9,
    title: 'ESE Senior Design',
    role: 'Intern - AquaBorea',
    link: 'https://devpost.com/software/team-16-aquaborea',
    description: [
      {
        section: '',
        bullets: [
          'constructed swimming pool in the back parking lot of engineering, facilitated drone testing on apartment rooftop, and supplied team members with coffee and sweet treats'
        ]
      }
    ],
    period: 'apr 2026'
  }
];
const publications = [
    {
      id: 1,
      title: '34th Street Magazine',
      publication: 'Features Writer',
      date: '2023 - 2024',
      link: 'https://www.34st.com/staff/meiling_mathur',
      description: 'The Daily Pennsylvanian\'s Arts and Culture Magazine, serving an audience of over 40,000 readers.',
      articles: [
        {
          title: 'Who Am I, If Not a Violinist?',
          link: 'https://www.34st.com/article/2024/04/penn-personal-essay-violin-computer-science-symphony-greater-twin-cities-youth-symphonies'
        },
        {
          title: 'This Article Does Not Exist',
          link: 'https://www.34st.com/article/2024/02/ai-deepfakes-social-media-generative-adversarial-network-gan-misinformation'
        },
        {
          title: 'Doing It For the Plot',
          link: 'https://www.34st.com/article/2024/02/fanfiction-writer-art-creation-self-expression-digital-space-fandom-skill-growth-love'
        },
        {
          title: 'Self–Diagnosis in the Age of the Endless Scroll',
          link: 'https://www.34st.com/article/2023/10/mental-health-awareness-neurodiversity-adhd-autism-anxiety'
        }
      ]
    },
    {
      id: 4,
      title: 'White Paper 2025',
      publication: 'White Paper Liaison, Student Committee on Undergraduate Education',
      date: 'February 2025',
      link: 'https://static1.squarespace.com/static/5985fe7059cc6828fa20a946/t/67aa64b073cb2e659de6e87b/1739220145767/WhitePaperWeb.pdf',
      description: 'SCUE\'s educational policy recommendations for Penn\'s administration, compiling five years of research, stakeholder collaboration, and input from Penn\'s student body. As DEI Committee Chair, I included my research on and recommendations to address socioeconomic disparities across campus. My work here informed the initiatives I helped draft for Penn\'s administration and the Board of Trustees as part of the University President\'s 2025 Penn Forward project that have now been implemented. Definitely a privilege to have been on this project.'
    },
    {
      id: 3,
      title: 'Penn Spark Newsletter',
      publication: 'President',
      date: '2024 - 2026',
      link: 'http://pennspark.substack.com/',
      description: 'Penn Spark\'s alumni and student newsletter of over 700 readers. It was sitting dormant for a few years, so I decided it was high time to revive it.'
    },
    {
      id: 2,
      title: 'Minnetonka Breezes',
      publication: 'Deputy Editor, Arts and Entertainment',
      date: '2021 - 2023',
      link: 'https://www.minnetonkabreezes.com/staff_name/meiling-mathur/',
      description: 'Minnetonka High School\'s student newspaper.',
      articles: [
        {
          title: 'Don’t Sell Your Soul for College',
          link: 'https://www.minnetonkabreezes.com/top-stories/2023/05/26/dont-sell-your-soul-for-college-yall/'
        }
      ]
    },
  ];


function ActivityCard({ activity, flipped, backId }) {
  return (
    <article className={`deck-card${flipped ? ' is-flipped' : ''}`}>
      <div className="deck-face deck-front" inert={flipped} aria-hidden={flipped}>
        <span className="period">{activity.period}</span>
        <Sparkles aria-hidden="true" size={54} strokeWidth={0.75} />
        <h3>{activity.title}</h3>
        <p className="role">{activity.role}</p>
      </div>
      <section id={backId} className="deck-face deck-back" inert={!flipped} aria-hidden={!flipped} tabIndex={0} aria-label={`${activity.title} details`}>
        <h3>{activity.title}</h3>
        {activity.link && <a className="details-link" href={activity.link} target="_blank" rel="noopener noreferrer">Website →</a>}
        {activity.description && activity.description.map((block) => (
          <div className="activity-section" key={block.section}>
            {block.section && <h4>{block.section}</h4>}
            <ul>{block.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          </div>
        ))}
      </section>
    </article>
  );
}

function ActivityDeck() {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [turn, setTurn] = useState(null);
  const activity = pennActivities[index];
  const gesture = useRef(null);
  const flipButton = useRef(null);
  const stackRef = useRef(null);

  useEffect(() => {
    const stack = stackRef.current;
    const onTouchMove = (event) => {
      const start = gesture.current;
      if (start?.type !== 'touch') return;
      if (event.touches.length !== 1) {
        gesture.current = null;
        return;
      }
      const touch = event.touches[0];
      if (touch.identifier !== start.id) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.hypot(dx, dy) >= 8) start.moved = true;
      if (!start.axis && (dx || dy)) {
        start.axis = Math.abs(dx) >= Math.abs(dy) * 0.75 ? 'horizontal' : 'vertical';
      }
      if (start.axis === 'horizontal' && event.cancelable) event.preventDefault();
    };
    stack.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => stack.removeEventListener('touchmove', onTouchMove);
  }, []);

  function changeCard(step) {
    if (turn) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTurn({ activity, flipped, step });
    }
    setFlipped(false);
    setIndex((current) => (current + step + pennActivities.length) % pennActivities.length);
  }

  function finishGesture(start, x, y, stack) {
    const dx = x - start.x;
    const dy = y - start.y;
    const swipe = Math.abs(dx) >= 24
      && (start.type === 'touch' ? start.axis === 'horizontal' : Math.abs(dx) > Math.abs(dy));
    if (swipe) {
      if (stack.contains(document.activeElement)) {
        flipButton.current.focus({ preventScroll: true });
      }
      changeCard(dx < 0 ? 1 : -1);
    } else if (!start.moved && Math.hypot(dx, dy) < 8) {
      if (flipped && stack.contains(document.activeElement)) {
        flipButton.current.focus({ preventScroll: true });
      }
      setFlipped((back) => !back);
    }
  }

  return (
    <section className="portfolio-section section-content activity-deck" id="activities" aria-labelledby="activities-title">
      <div className="deck-intro">
        <h2 id="activities-title">things i've done</h2>
        <p>tap to flip. swipe for next.</p>
        <div className="deck-controls">
          <span aria-live="polite">{index + 1} / {pennActivities.length}<span className="portfolio-sr">: {activity.title}</span></span>
          <button
            type="button"
            className="deck-next"
            aria-label="Next activity"
            aria-keyshortcuts="ArrowLeft ArrowRight"
            onClick={() => changeCard(1)}
            onKeyDown={(event) => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              changeCard(event.key === 'ArrowLeft' ? -1 : 1);
            }}
          >
            <ArrowRight size={28} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="deck-stage">
        <button
          type="button"
          className="deck-flip portfolio-sr"
          ref={flipButton}
          aria-label={flipped ? 'Show front of activity card' : 'Show back of activity card'}
          aria-controls="activity-back"
          aria-expanded={flipped}
          onClick={() => { if (!turn) setFlipped((back) => !back); }}
        />
        <div
          className={`deck-stack${turn ? ` deck-turn-${turn.step > 0 ? 'forward' : 'backward'}` : ''}`}
          ref={stackRef}
          onTouchStart={(event) => {
            if (event.touches.length !== 1) {
              gesture.current = null;
              return;
            }
            if (turn || event.target.closest('a')) return;
            const touch = event.touches[0];
            gesture.current = { type: 'touch', id: touch.identifier, x: touch.clientX, y: touch.clientY, moved: false, axis: null };
          }}
          onTouchEnd={(event) => {
            const start = gesture.current;
            if (start?.type !== 'touch') return;
            const touch = Array.from(event.changedTouches).find((item) => item.identifier === start.id);
            if (!touch) return;
            gesture.current = null;
            finishGesture(start, touch.clientX, touch.clientY, event.currentTarget);
          }}
          onTouchCancel={() => {
            if (gesture.current?.type === 'touch') gesture.current = null;
          }}
          onPointerDown={(event) => {
            if (event.pointerType === 'touch' || turn || !event.isPrimary || event.button !== 0 || event.target.closest('a')) return;
            gesture.current = { type: 'pointer', id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const start = gesture.current;
            if (start?.type === 'pointer' && start.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) >= 8) {
              start.moved = true;
            }
          }}
          onPointerUp={(event) => {
            const start = gesture.current;
            if (start?.type !== 'pointer' || start.id !== event.pointerId) return;
            gesture.current = null;
            finishGesture(start, event.clientX, event.clientY, event.currentTarget);
          }}
          onLostPointerCapture={(event) => {
            if (gesture.current?.type === 'pointer' && gesture.current.id === event.pointerId) gesture.current = null;
          }}
        >
          {turn && (
            <div className="deck-motion deck-outgoing" inert aria-hidden="true">
              <ActivityCard activity={turn.activity} flipped={turn.flipped} />
            </div>
          )}
          <div
            className="deck-motion deck-current"
            key={activity.id}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setTurn(null);
            }}
          >
            <ActivityCard activity={activity} flipped={flipped} backId="activity-back" />
          </div>
        </div>
      </div>
    </section>
  );
}

const descriptionCharsPerStep = 2;
const readLabel = 'read here →';
const articleSeparator = ' · ';
const projectsLabel = 'read the stories behind my projects by tapping the stars above';
const writingEntries = publications.map((pub) => {
  const line = `${pub.title} — ${pub.publication} · ${pub.date}`;
  const articleStart = line.length + Math.ceil(pub.description.length / descriptionCharsPerStep);
  let linkStart = articleStart;
  const articles = (pub.articles ?? []).map((article, index) => {
    const separatorStart = linkStart;
    if (index > 0) linkStart += articleSeparator.length;
    const start = linkStart;
    linkStart += article.title.length;
    return { ...article, separatorStart, start };
  });
  return { ...pub, line, articleStart, articles, linkStart, steps: linkStart + readLabel.length };
});
const projectsStart = writingEntries.reduce((count, { steps }) => count + steps, 0);
const totalSteps = projectsStart + projectsLabel.length;

function TypedText({ text, count, caret, inline = false }) {
  const end = Math.max(0, count);
  if (inline) {
    return (
      <span aria-hidden="true">
        {text.slice(0, end)}
        {caret && <span className="typewriter-caret" />}
        <span className="typewriter-remainder">{text.slice(end)}</span>
      </span>
    );
  }
  return (
    <>
      <span className="typewriter-full">{text}</span>
      <span className="typewriter-animated" aria-hidden="true">
        {text.slice(0, end)}
        {caret && <span className="typewriter-caret" />}
        <span className="typewriter-remainder">{text.slice(end)}</span>
      </span>
    </>
  );
}

function Writing() {
  const sectionRef = useRef(null);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        cancelAnimationFrame(frame);
        started = false;
        setTyped(0);
        return;
      }
      if (entry.intersectionRatio < 0.3 || started) return;
      started = true;
      if (motion.matches) {
        setTyped(totalSteps);
        return;
      }
      const start = performance.now();
      const advance = (now) => {
        const progress = motion.matches ? totalSteps : Math.min(totalSteps, Math.floor(Math.max(0, now - start) / 8));
        setTyped(progress);
        if (progress < totalSteps) frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
    }, { threshold: [0, 0.3] });
    observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="portfolio-section section-content writing-section" id="writing" ref={sectionRef} aria-labelledby="writing-title">
      <h2 id="writing-title">things i've written</h2>
      <ul className="publications-list">
        {writingEntries.map((pub, index) => {
          const start = writingEntries.slice(0, index).reduce((count, { steps }) => count + steps, 0);
          const progress = typed - start;
          const typingTitle = progress >= 0 && progress < pub.line.length;
          const typingDescription = progress >= pub.line.length && progress < pub.articleStart;
          const typingLink = progress >= pub.linkStart && progress < pub.steps;
          return (
            <li key={pub.id} className="publication-card">
              <h3 className="typewriter-title">
                <TypedText text={pub.line} count={progress} caret={typingTitle} />
              </h3>
              <p className="typewriter-description">
                <TypedText
                  text={pub.description}
                  count={(progress - pub.line.length) * descriptionCharsPerStep}
                  caret={typingDescription}
                />
              </p>
              {pub.articles.length > 0 && (
                <p className="publication-articles">
                  {pub.articles.map((article, articleIndex) => (
                    <Fragment key={article.link}>
                      {articleIndex > 0 && (
                        <TypedText
                          inline
                          text={articleSeparator}
                          count={progress - article.separatorStart}
                          caret={progress >= article.separatorStart && progress < article.start}
                        />
                      )}
                      <a href={article.link} target="_blank" rel="noopener noreferrer" aria-label={article.title}>
                        <TypedText
                          inline
                          text={article.title}
                          count={progress - article.start}
                          caret={progress >= article.start && progress < article.start + article.title.length}
                        />
                      </a>
                    </Fragment>
                  ))}
                </p>
              )}
              <a href={pub.link} target="_blank" rel="noopener noreferrer" className="read-more" aria-label={`Read ${pub.title}`}>
                <TypedText text={readLabel} count={progress - pub.linkStart} caret={typingLink} />
              </a>
            </li>
          );
        })}
      </ul>
      <Link to="#projects" className="writing-projects-link" aria-label={projectsLabel}>
        <TypedText
          inline
          text={projectsLabel}
          count={typed - projectsStart}
          caret={typed >= projectsStart && typed < totalSteps}
        />
        <span className="writing-projects-symbol" aria-hidden="true">
          {' '}<Star className={`writing-projects-star${typed < totalSteps ? ' pending' : ''}`} size={14} fill="currentColor" />
          {typed >= totalSteps && <span className="typewriter-caret" />}
        </span>
      </Link>
    </section>
  );
}

export default function PortfolioSections() {
  return (
    <>
      <ProjectGalaxy projects={projects} />
      <ActivityDeck />
      <Writing />
    </>
  );
}
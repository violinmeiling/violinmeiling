import './WorkExperience.css';
import { useRef } from 'react';
import PortfolioDialog from './PortfolioDialog';

function WorkExperience() {
  const dialogRef = useRef(null);
  const experiences = [
    {
      id: 1,
      company: 'RBC, Solution Acceleration & Innovation',
      location: 'Orlando, Florida',
      positions: [
        {
          title: 'Applied AI Intern',
          period: 'June 2026 - August 2026',
          duration: '3 mos',
          highlights: []
        },
        {
          title: 'Innovation Intern',
          period: 'June 2025 - August 2025',
          duration: '3 mos',
          highlights: []
        }
      ]
    },
    {
      id: 2,
      company: 'National University of Singapore',
      location: 'Queenstown, Singapore',
      positions: [
        {
          title: 'Research Intern',
          period: 'May 2024 - July 2024',
          duration: '3 mos',
          highlights: [
            'Built binary and multiclass computer vision models to classify 6 lettuce leaf diseases in aquaponics systems, reaching 92.5% accuracy',
            'Engineered a preprocessing, segmentation, and GAN-based augmentation pipeline that expanded the training set from 46 to 125 images (2.7x) and improved accuracy by 10%; handed off to aquaponics startup team for deployment in their farms'
          ]
        }
      ]
    },
    {
      id: 3,
      company: 'Securian Financial',
      location: 'St. Paul, Minnesota',
      positions: [
        {
          title: 'Engineering Analyst Intern',
          period: 'June 2023 - August 2023',
          duration: '3 mos',
          highlights: []
        }
      ]
    },
    {
      id: 4,
      company: 'Claire Givens Violins Inc',
      location: 'Minneapolis, Minnesota',
      positions: [
        {
          title: 'Intern',
          period: 'June 2021 - August 2022',
          duration: '1 yr 3 mos',
          highlights: []
        }
      ]
    },
    {
      id: 5,
      company: 'Violin Teacher',
      location: 'Minnetonka, Minnesota',
      positions: [
        {
          title: 'Self-employed',
          period: 'June 2020 - June 2023',
          duration: '3 yrs 1 mo',
          highlights: [
            'Taught weekly private violin lessons',
            'Founded and directed Scherzo Music Tutoring program at Minnetonka High School (2022-2023)'
          ]
        }
      ]
    }
  ];

  const renderExperience = (exp, inDialog = false) => (
    <div
      key={exp.id}
      className={`experience-card${inDialog ? '' : ' home-card-action'}`}
      onClick={inDialog ? undefined : () => dialogRef.current.showModal()}
    >
      <div className="company-header">
        <h3 className="company">{exp.company}</h3>
      </div>
      <p className="location">{exp.location}</p>
      <div className="positions-container">
        {exp.positions.map((position) => (
          <div key={position.title} className="position">
            <div className="position-content">
              <div className="position-header">
                <h4>{position.title}</h4>
                <span className="duration">{position.duration}</span>
              </div>
              <p className="period">{position.period}</p>
              {position.highlights.length > 0 && (
                <ul className="highlights">
                  {position.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="work-experience" id="work">
      <div className="home-panel-heading">
        <h2>experience</h2>
        <button type="button" className="portfolio-button" aria-haspopup="dialog" aria-label="See all work experience" onClick={() => dialogRef.current.showModal()}>see all →</button>
      </div>
      {renderExperience(experiences[0])}
      <PortfolioDialog dialogRef={dialogRef} title="Work experience" iconClose stickyClose>
        {experiences.map((experience) => renderExperience(experience, true))}
      </PortfolioDialog>
    </section>
  );
}

export default WorkExperience;

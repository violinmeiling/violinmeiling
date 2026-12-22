import './Education.css';
import { useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PortfolioDialog from './PortfolioDialog';

function Coursework({ children }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <>
      <button
        type="button"
        className="coursework-toggle"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded(!expanded)}
      >
        the bachelor's degree in question
      </button>
      <div className="coursework-collapse" id={id} inert={!expanded}>
        {children}
      </div>
    </>
  );
}

function Education() {
  const dialogRef = useRef(null);
  const pennCard = (inDialog = false) => (
    <div
      className={`education-card${inDialog ? '' : ' home-card-action'}`}
      onClick={inDialog ? undefined : (event) => {
        if (!event.target.closest('a, button')) dialogRef.current.showModal();
      }}
    >
      <h3>Computer and Information Science (BSE)</h3>
      <h4>University of Pennsylvania, School of Engineering and Applied Science</h4>
      <p className="graduation">Graduating May 2027 one way or another</p>
      <p className="concentration">
        <strong>Concentration:</strong> Artificial Intelligence<br />
        <strong>Minors:</strong> Data Science, Mathematics, Economics, Engineering Entrepreneurship
      </p>
      <p className="activities-intro">
        I led the aerospace club for two years,
        served as president of Penn's premier tech and design club,
        and now help run our swing dancing troupe. In my spare time, I am working toward my bachelor's degree in Computer Science.
      </p>
      <Coursework>
        <ul className="coursework-list">
          <li>Applied Machine Learning (CIS 5190)</li>
          <li>Artificial Intelligence (CIS 4210)</li>
          <li>Scalable and Cloud Computing (NETS 2120)</li>
          <li>Design of Mechatronic Systems (MEAM 5100)</li>
          <li>Bioengineering Senior Design (BE4950)</li>
          <li>Introduction to Networks and Protocols (ESE 5070)</li>
          <li>Database and Information Systems (CIS 5500)</li>
          <li>Computer Organization and Design (CIS 4710)</li>
          <li>Operating Systems Design and Implementation (CIS 5480)</li>
          <li>Engineering Entrepreneurship I and II (EAS 5450 and EAS 5460)</li>
          <li>Human Systems Engineering (ESE 5430)</li>
          <li>Intellectual Property and Business Law (EAS 5070)</li>
          <li>Engineering Economics (ESE 5400)</li>
          <li>Engineering Ethics (EAS 2030)</li>
          <li>Data Structures and Algorithms (CIS 1210)</li>
          <li>Introduction to Algorithms (CIS 3200)</li>
          <li>Programming Languages and Techniques (CIS 1200)</li>
          <li>Introduction to Computer Systems (CIS 2400)</li>
          <li>Mathematical Foundations of Computer Science (CIS 1600)</li>
          <li>Automata, Computability, and Complexity (CIS 2620)</li>
          <li>Intermediate Microeconomics (ECON 2100)</li>
          <li>Game Theory (ECON 4100)</li>
          <li>Market Design (ECON 4130)</li>
          <li>Behavioral Economics (ECON 4160)</li>
          <li>Statistics for Economists (ECON 2300)</li>
          <li>Multivariable Calculus (MATH 1410)</li>
          <li>Linear Algebra and Differential Equations (MATH 2400 and MATH 3120)</li>
          <li>Probability (STAT 4300)</li>
          <li>Principles of Physics I: Mechanics and Wave Motion (PHYS 0150)</li>
          <li>Principles of Physics II: Electromagnetism and Radiation (PHYS 0151)</li>
        </ul>
      </Coursework>
      <Link to="#activities" className="read-more-button" onClick={inDialog ? () => dialogRef.current.close() : undefined}>
        read more about the rest of my activities →
      </Link>
    </div>
  );

  return (
    <section className="education" id="education">
      <div className="home-panel-heading">
        <h2>education</h2>
        <button type="button" className="portfolio-button" aria-haspopup="dialog" aria-label="See all education" onClick={() => dialogRef.current.showModal()}>see all →</button>
      </div>
      {pennCard()}
      <PortfolioDialog dialogRef={dialogRef} title="Education" iconClose stickyClose>
        {pennCard(true)}
        <div className="education-card">
          <h3>Minnetonka High School</h3>
          <h4>2019 – 2023</h4>
          <p className="gpa"><strong>GPA: 4.65 | Summa cum laude</strong></p>
          <p className="quote-intro">
            We didn't do yearbook quotes, but my school newspaper did let me paint one on a brick on the wall of our English classroom:
            <i> "Life has a way of giving you exactly what you need and nothing more."</i>
          </p>
          <Link to="/highschool" className="read-more-button">
            the secret to my college application →
          </Link>
        </div>
      </PortfolioDialog>
    </section>
  );
}

export default Education;

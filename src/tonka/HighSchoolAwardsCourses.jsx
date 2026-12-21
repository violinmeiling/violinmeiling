export function HighSchoolAwards() {
  const awards = [
    {
      title: 'National Merit Finalist',
      organization: 'National Merit Scholarship Corporation',
      year: '2023'
    },
    {
      title: 'Enrichment Scholar Student of the Year',
      organization: 'Minnetonka High School Activities Department',
      year: '2023'
    },
    {
      title: 'Writing Center Exemplary Service Award',
      organization: 'Minnetonka High School Writing Center',
      year: '2023'
    },
    {
      title: 'Bausch and Lomb Honorary Science Award',
      organization: 'University of Rochester',
      year: '2022'
    },
    {
      title: 'Platinum Bilingual Seal – Mandarin Chinese',
      organization: 'Minnesota Department of Education',
      year: '2022'
    },
    {
      title: 'Student Recognition Award',
      organization: 'Minnetonka High School',
      year: '2021'
    },
    {
      title: 'Silver Key – Literacy Narrative',
      organization: 'Scholastic Art & Writing Awards',
      year: '2021'
    },
    {
      title: 'AP Scholar with Distinction',
      organization: 'College Board',
      year: '2021'
    }
  ];

  return (
    <aside className="archive-sidebar" aria-labelledby="tonka-awards-title">
      <h2 id="tonka-awards-title">awards</h2>
      <ul className="archive-awards">
        {awards.map((award) => (
          <li key={award.title} data-archive-reveal>
            <h3>{award.title}</h3>
            <p>{award.organization} · {award.year}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function HighSchoolCourses() {
  const courses = [
    'Differential Equations and Linear Algebra',
    'Multivariable Calculus',
    'AP Physics C: Electricity and Magnetism',
    'AP Biology',
    'AP Chemistry',
    'AP Physics 1',
    'AP Calculus BC',
    'AP Statistics',
    'AP Language and Composition',
    'AP US History',
    'AP World History',
    'AP Human Geography',
    'IB Music SL',
    'AP Chinese Language and Culture',
    'AP Macroeconomics',
    'AP Psychology'
  ];

  return (
    <section className="archive-section archive-coursework" aria-labelledby="coursework-title">
      <h2 id="coursework-title">coursework</h2>
      <ul className="archive-course-line" role="list" data-archive-reveal>
        {courses.map((course) => <li key={course}>{course}</li>)}
      </ul>
    </section>
  );
}
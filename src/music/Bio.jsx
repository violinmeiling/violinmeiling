import './Bio.css';

function Bio() {
  return (
    <article className="about" id="about" aria-labelledby="music-bio-title">
      <div className="section-content">
        <h2 id="music-bio-title">bio</h2>
        <p className="about-blurb" data-archive-reveal>
          Meiling Mathur has been playing violin since they were nine under the instructions of Bacco Liu, Aaron Janse, and Min-Young Kim, as well as the Daedalus String Quartet, Artaria String Quartet, Gemini Piano Trio, and Meadowlark String Quartet. Meiling made their debut at age 13 with the Gemini Piano Trio in Maryland and was recognized in the MNSOTA’s 2021 Mary West Solo Competition and the Progressive Musicians’s 2020 International Violin and Piano Competition. As a member of the Sedarski Quartet and Hildegard Quartet, Meiling’s chamber ensembles performed at various gigs, participated in the 2022 and 2023 Artaria String Quartet’s Stringwood Chamber Music Festival, and were recognized in the 2023 MSHSL Solo/Ensemble Festival.
        </p>
        <p className="about-blurb" data-archive-reveal>
          Meiling served as concertmaster of the Minnetonka High School Symphony Orchestra and toured Southern Italy as principal second violin of the Greater Twin Cities Youth Symphonies (GTCYS) Symphony Orchestra in 2022. Meiling was invited to perform with the Minnetonka High School Wind Ensemble and Concert Choir, as well as conduct the Minnetonka High School Concert Orchestra. In addition to performance, Meiling taught violin privately from 2020 until their graduation and founded the Scherzo Music Tutoring program in 2022 to provide orchestra students without private teachers with volunteer lessons from upperclassmen.
        </p>
        <p className="about-blurb" data-archive-reveal>
          Meiling studied with Min-Young Kim at the University of Pennsylvania and performed with Schrödinger’s Quartet and other chamber ensembles as a violinist and violist through Penn Chamber under the instruction of the University of Pennsylvania’s Music Department faculty. Meiling’s chamber groups have performed at campus events and program recitals, and Meiling has also been involved with the pit orchestras for Penn’s student theatre groups.
        </p>
        <p className="about-blurb" data-archive-reveal>
          Outside of violin, Meiling has been playing the piano since they were three and writing their own songs since they were 13. Meiling is currently learning how to sing, play the guitar, and produce their own music.
        </p>
      </div>
    </article>
  );
}

export default Bio;

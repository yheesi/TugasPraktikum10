
function About() {
  const bio =
    "Halo! Aku Yheesi Adhelia, lahir di Bantul pada 19 April 2007. Saat ini aku merupakan mahasiswa Sistem Informasi semester 3. Aku suka membaca novel karena senang menikmati berbagai cerita dan kisah menarik. Selain itu, aku juga suka mencoba hal-hal baru, mempelajari teknologi, serta tertarik dengan pengolahan dan analisis data. Dan pastinya tidak pernah menolak semangkuk mi ayam. Bagiku, kebahagiaan bisa ditemukan dari hal-hal sederhana.";

  const hobi = [
    "Membaca Novel",
    "Menikmati Mi Ayam",
    "Mencoba Hal Baru"
  ];

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "MySQL",
    "Microsoft Excel",
    "Python",
    "React"
  ];

  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <span>01 — INTRODUCTION</span>
        <h2>
          About <em>Me.</em>
        </h2>
      </div>

      <div className="about-content">
        <p className="about-number">01</p>

        <div>
          <p className="bio">{bio}</p>

          <h3>Things I Love</h3>

          <div className="skills-list">
            {hobi.map((item, index) => (
              <span className="skill-item" key={index}>
                ♡ {item}
              </span>
            ))}
          </div>

          {hobi.length > 0 && (
            <p className="total-hobi">
              Saat ini ada {hobi.length} hal yang aku sukai.
            </p>
          )}

          <h3>My Skills</h3>

          <div className="skills-list">
            {skills.map((skill, index) => (
              <span className="skill-item" key={index}>
                {skill}
              </span>
            ))}
          </div>

          <p className="total-hobi">
            Skills I'm learning and developing.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;

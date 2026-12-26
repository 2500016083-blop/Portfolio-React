function About() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Figma", "Canva"];
  const lagiBukaKolaborasi = true;

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <p className="section-label">GET TO KNOW ME</p>

        <h2>
          About <span>Me.</span>
        </h2>

        <p className="bio">
          Halo! Saya Ibnu Umar Assyafi biasanya dipanggil Rasyaa, seorang mahasiswa yang memiliki ketertarikan pada bidang teknologi informasi, khususnya dalam pengembangan website dan desain antarmuka pengguna.
          Saya senang mempelajari hal-hal baru, terutama yang berkaitan dengan teknologi dan pengembangan aplikasi. Melalui kegiatan perkuliahan dan praktikum, serta organisasi, saya terus berusaha meningkatkan kemampuan serta pengalaman di bidang tersebut.
          Saya percaya bahwa proses belajar dan mencoba hal baru merupakan bagian penting untuk mengembangkan kemampuan diri.
        </p>

        {lagiBukaKolaborasi && (
          <p className="status">Currently open to collaboration.</p>
        )}

        <div className="skills-wrap">
          <h3>MY SKILLS</h3>

          <ul className="skills-list">
            {skills.map((skill) => (
              <li key={skill} className="skill-item">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;

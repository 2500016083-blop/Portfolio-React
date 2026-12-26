import portfolio from "../assets/personal portfolio.jpeg";
import systemInformation from "../assets/system information.jpeg";
import uiDesign from "../assets/ui design.jpeg";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Web Profil Pribadi",
      subtitle: "React · CSS",
      cover: portfolio,
      selesai: true,
    },
    {
      id: 2,
      title: "Aplikasi Catatan Tugas",
      subtitle: "JavaScript · HTML",
      cover: systemInformation,
      selesai: true,
    },
    {
      id: 3,
      title: "Desain Katalog Kopi",
      subtitle: "Figma · CSS",
      cover: uiDesign,
      selesai: false,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-inner">
        <div className="projects-heading">
          <div>
            <p className="section-label">MY RECENT WORK</p>
            <h2>
              Selected <span>Works.</span>
            </h2>
          </div>

          <p className="projects-desc">
            Beberapa proyek dan karya yang pernah saya buat selama belajar
            pengembangan web dan desain.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card-image">
                <img src={project.cover} alt={project.title} />
              </div>

              <div className="project-card-info">
                <h3>{project.title}</h3>

                <p className="project-subtitle">{project.subtitle}</p>

                <p
                  className={`project-status ${
                    project.selesai ? "is-completed" : "is-in-progress"
                  }`}
                >
                  {project.selesai ? "Completed" : "In Progress"}
                </p>
                
              </div>
            </article>
          ))}
        </div>
      </div>

      <footer className="footer">
        <p>© 2026 — Portfolio Rasyaa</p>
      </footer>
    </section>
  );
}

export default Projects;

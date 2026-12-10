
function Projects() {
  const projects = [
    {
      nomor: "01",
      nama: "Warung Leax",
      kategori: "HACKATHON,",
      deskripsi:
        "Warung Leax merupakan proyek website pemesanan makanan online yang dibuat untuk memudahkan pelanggan melihat daftar menu dan melakukan pemesanan. Website ini memiliki tampilan menu makanan, keranjang belanja, dan halaman checkout.",
      teknologi: ["HTML", "CSS", "JavaScript"]
    },
    {
      nomor: "02",
      nama: "UI/UX Design",
      kategori: "UI/UX DESIGN",
      deskripsi:
        "Proyek perancangan desain  menggunakan Figma, mulai dari pembuatan tampilan halaman login, register, dan Password hingga merancang pengalaman pengguna agar aplikasi mudah digunakan.",
      teknologi: ["Figma", "UI Design", "UX Design"]
    },
    {
      nomor: "03",
      nama: "Personal Portfolio",
      kategori: "WEB DEVELOPMENT",
      deskripsi:
        "Pembuatan website portfolio pribadi untuk memperkenalkan profil, menampilkan kemampuan, dan mendokumentasikan karya selama perjalanan belajar di bidang Sistem Informasi.",
      teknologi: ["React", "JavaScript", "CSS"]
    },
    {
      nomor: "04",
      nama: "Kantin Yheesi",
      kategori: "WEB DEVELOPMENT",
      deskripsi:
        "Kantin Yheesi merupakan website pemesanan makanan dan minuman yang menampilkan berbagai pilihan menu, informasi harga, serta fitur pemesanan untuk memudahkan pelanggan.",
      teknologi: ["React", "JavaScript", "CSS"]
    }
  ];

  return (
    <section className="section project-section" id="projects">
      <div className="section-heading">
        <span>02 — MY JOURNEY</span>
        <h2>
          Selected <em>Project.</em>
        </h2>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.nomor}>
            <span className="project-number">
              {project.nomor}
            </span>

            <div className="project-info">
              <p>{project.kategori}</p>
              <h3>{project.nama}</h3>
              <span>{project.deskripsi}</span>

              <div className="project-tech">
                {project.teknologi.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
            </div>

            <span className="project-arrow">↗</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

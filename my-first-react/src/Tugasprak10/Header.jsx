
import fotoProfil from '../assets/Foto.png.jpeg';

function Header() {
  const nama = "Yheesi Adhelia";
  const jurusan = "Mahasiswa Sistem Informasi";

  return (
    <header className="hero">
      <nav className="navbar">
        <h2>Y.A<span>.</span></h2>
        <a href="#about">ABOUT ME ↗</a>
      </nav>

      <div className="hero-content">
        <div className="hero-text">
          <p className="eyebrow">PERSONAL PORTFOLIO — 2026</p>
          <p className="hello">Hello, I'm</p>

          <h1>
            Yheesi
            <br />
            <span>Adhelia.</span>
          </h1>

          <p className="hero-description">
            {jurusan} yang senang membaca,
            menikmati cerita, dan mencoba hal-hal baru.
          </p>

          <div className="hero-tags">
            <span>✦ Sistem Informasi</span>
            <span>✦ Semester 3</span>
          </div>

          <a href="#about" className="explore-link">
            EXPLORE MY PROFILE ↓
          </a>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <img
              src={fotoProfil}
              alt={`Foto profil ${nama}`}
            />
          </div>

          <div className="photo-note">
            Nice to meet you! ♡
          </div>

          <div className="circle-decoration">
            Y.A
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>BASED IN YOGYAKARTA</span>
        <span>GET TO KNOW ME BETTER ↓</span>
      </div>
    </header>
  );
}

export default Header;

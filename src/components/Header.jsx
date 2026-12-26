import fotoUrl from "../assets/foto rasyaa.jpeg";

function Header() {
  const namaPanggilan = "RASYAA";
  const namaAsli = "Ibnu Umar Assyafi";
  const deskripsi =
    "Mahasiswa Sistem Informasi Universitas Ahmad Dahlan (UAD) · Web & UI Designer. Suka design tapi kalo lagi minat aja, sekarang lagi minat btw.";

  const warnaHuruf = [
    "#5b4bc4",
    "#8e44ad",
    "#e84393",
    "#ff7675",
    "#fdcb6e",
    "#00b894",
  ];

  return (
    <header className="profile-header">
      <div className="hero-row">
        <img
          src={fotoUrl}
          alt={`Foto profil ${namaPanggilan}`}
          className="profile-photo"
        />

        <div className="hero-text">
          <h1 className="wordmark">
            {namaPanggilan.split("").map((huruf, index) => (
              <span
                key={index}
                style={{
                  color: warnaHuruf[index % warnaHuruf.length],
                  transform: index % 2 === 0 ? "rotate(-4deg)" : "rotate(4deg)",
                }}
              >
                {huruf}
              </span>
            ))}
          </h1>

          <p className="real-name">{namaAsli}</p>
          <p className="tagline">{deskripsi}</p>
        </div>
      </div>
    </header>
  );
}

export default Header;

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="navbar-logo">
        R<span>.</span>
      </a>

      <div className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
      </div>
    </nav>
  );
}

export default Navbar;

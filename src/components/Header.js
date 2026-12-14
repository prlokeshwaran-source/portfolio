import '../styles/Header.css';

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Gobinaath home">G<span>.</span></a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a><a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
      </nav>
      <a className="availability" href="#contact"><span className="availability-dot" /> Let’s connect</a>
    </header>
  );
}

export default Header;

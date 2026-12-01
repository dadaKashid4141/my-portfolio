
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar navbar-expand-lg portfolio-navbar fixed-top">
      <div className="container">
        <a className="navbar-brand brand-logo" href="#home" onClick={closeMenu}>
          DK<span>.</span>
        </a>

        <button
          className="navbar-toggler custom-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto align-items-lg-center">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.label}>
                <a
                  className="nav-link"
                  href={link.href}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="btn btn-brand d-none d-lg-inline-flex align-items-center gap-2"
          >
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          <BookOpen className={styles.logoIcon} size={32} />
          <span>Story Charm</span>
        </Link>

        {/* Mobile Menu Button */}
        <button className={styles.mobileMenuBtn} onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop & Mobile Links */}
        <div className={`${styles.navLinks} ${isOpen ? styles.active : ''}`}>
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/how-it-works" onClick={() => setIsOpen(false)}>How It Works</Link>
          <Link to="/themes" onClick={() => setIsOpen(false)}>Themes</Link>
          <Link to="/pricing" onClick={() => setIsOpen(false)}>Pricing</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link to="/order" className="btn btn-primary" onClick={() => setIsOpen(false)}>
            Create Your Story
          </Link>
        </div>
      </div>
    </nav>
  );
}

import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerSection}>
          <h3>Story Charm</h3>
          <p>Where every child becomes a hero.</p>
        </div>
        
        <div className={styles.footerSection}>
          <h4>Links</h4>
          <a href="/about">About Us</a>
          <a href="/pricing">Pricing</a>
          <a href="/contact">Contact</a>
        </div>

        <div className={styles.footerSection}>
          <h4>Connect</h4>
          <div className={styles.socials}>
            <a href="#"><Facebook size={24} /></a>
            <a href="#"><Instagram size={24} /></a>
            <a href="#"><Twitter size={24} /></a>
            <a href="mailto:hello@storycharm.com"><Mail size={24} /></a>
          </div>
        </div>
      </div>
      <div className={styles.copyright}>
        <p>&copy; {new Date().getFullYear()} Story Charm. All rights reserved.</p>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import heroImage from '../assets/images/hero.png';
import { Star, Heart, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className={styles.home}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroContainer}`}>
          <div className={styles.heroContent}>
            <h1 className="animate-float">Make Your Child the Hero of Their Own Story!</h1>
            <p>
              Magical, personalized birthday storybooks where your child goes on an
              unforgettable adventure. The perfect gift for ages 2-10.
            </p>
            <div className={styles.heroButtons}>
              <Link to="/order" className="btn btn-primary">Create Your Story</Link>
              <Link to="/how-it-works" className="btn btn-secondary">See How It Works</Link>
            </div>
          </div>
          <div className={styles.heroImageWrapper}>
            <img src={heroImage} alt="Magical Storybook" className={styles.heroImage} />
            {/* Decorative elements */}
            <div className={styles.sparkle1}><Star size={30} color="#FFB7B2" fill="#FFB7B2" /></div>
            <div className={styles.sparkle2}><Star size={20} color="#FFF3CD" fill="#FFF3CD" /></div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="section bg-white">
        <div className="container">
          <h2 className="text-center mb-5">Why Parents Love Story Charm</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <Heart size={48} className={styles.featureIcon} />
              <h3>Emotional Connection</h3>
              <p>Stories designed to boost confidence and make them feel special.</p>
            </div>
            <div className={styles.featureCard}>
              <Star size={48} className={styles.featureIcon} />
              <h3>Fully Personalized</h3>
              <p>Customize name, traits, friends, and even family members!</p>
            </div>
            <div className={styles.featureCard}>
              <ShieldCheck size={48} className={styles.featureIcon} />
              <h3>Safe & Educational</h3>
              <p>Age-appropriate content with positive morals and lessons.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

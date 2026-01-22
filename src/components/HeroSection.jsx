'use client';

import { Container, Button } from 'react-bootstrap';

export default function HeroSection() {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay}></div>

      <Container style={styles.content} className="text-center">
        <h1 style={styles.title}>
          BECOME A WORLD CLASS{' '}
          <span style={styles.highlight}>TECH TALENT</span>
        </h1>

        <p style={styles.subtitle}>
          Learn tech from top industry experts and explore global and funding
          opportunities in a thriving tech community.
        </p>

        <div style={styles.buttons}>
          <Button variant="outline-light">
            <i className="bi bi-info-circle me-2"></i>
            Learn More
          </Button>

          <Button variant="primary">
            <i className="bi bi-rocket-takeoff me-2"></i>
            Start Now
          </Button>
        </div>
      </Container>
    </section>
  );
}

const primaryBlue = '#0d6efd';

const styles = {
  hero: {
    minHeight: '100vh',
    backgroundImage: "url('/images/hero-bg.png')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.65)',
  },
  content: {
    position: 'relative',
    zIndex: 2,
    color: '#fff',
  },
  title: {
    fontSize: '3rem',
    fontWeight: 700,
    marginBottom: '1rem',
  },
  highlight: {
    color: primaryBlue,
  },
  subtitle: {
    fontSize: '1.2rem',
    maxWidth: '720px',
    margin: '0 auto 2rem',
    lineHeight: 1.6,
  },
  buttons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
  },
};

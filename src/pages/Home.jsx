import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      {/* Hero Section */}
      <section style={styles.hero}>
        <img src="/logo.png" alt="Made With Love Co." style={styles.logo} />
        <h1 style={styles.heroTitle}>Find the Perfect Gift</h1>
        <p style={styles.heroSubtext}>
          Handcrafted with love, designed to celebrate your most cherished moments.
          Every gift tells a story, every detail matters.
        </p>
        <button style={styles.ctaButton} onClick={() => navigate('/shop')}>
          Shop Now
        </button>
      </section>

      {/* Our Story Section */}
      <section style={styles.section}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Our Story</h2>
          <p style={styles.text}>
            Made With Love Co. was born from a simple belief: that the best gifts are those 
            made by hand and given from the heart. Each piece we create carries the warmth 
            of human touch, the patience of careful craftsmanship, and the joy of celebrating 
            life's beautiful moments. We don't just make gifts—we help you express emotions 
            that words sometimes can't capture.
          </p>
        </div>
      </section>

      {/* What We Offer Section */}
      <section style={styles.sectionAlt}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitleLight}>What We Offer</h2>
          <div style={styles.offerGrid}>
            <div style={styles.offerCard}>
              <h3 style={styles.offerTitle}>🌸 Pipe Cleaner Flower Bouquets</h3>
              <p style={styles.offerText}>
                Everlasting blooms that never wilt, handcrafted petal by petal
              </p>
            </div>
            <div style={styles.offerCard}>
              <h3 style={styles.offerTitle}>🎁 Gift Hampers</h3>
              <p style={styles.offerText}>
                Thoughtfully curated collections for every celebration
              </p>
            </div>
            <div style={styles.offerCard}>
              <h3 style={styles.offerTitle}>📖 Custom Magazines & Memory Gifts</h3>
              <p style={styles.offerText}>
                Personalized keepsakes that capture your unique story
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Banner */}
      <section style={styles.offerBanner}>
        <div style={styles.container}>
          <h2 style={styles.bannerTitle}>✨ Special Offer</h2>
          <p style={styles.bannerText}>
            Get 10% off on all orders above ₹1500
          </p>
        </div>
      </section>
    </div>
  );
}

const styles = {
  hero: {
    padding: '100px 20px',
    textAlign: 'center',
    backgroundColor: '#5b1f1a',
    color: '#f5efe6',
  },
  logo: {
    width: '160px',
    marginBottom: '20px',
  },
  heroTitle: {
    fontSize: '48px',
    marginBottom: '20px',
    letterSpacing: '2px',
  },
  heroSubtext: {
    fontSize: '18px',
    maxWidth: '600px',
    margin: '0 auto 40px',
    lineHeight: '1.6',
    opacity: '0.95',
  },
  ctaButton: {
    padding: '16px 48px',
    fontSize: '18px',
    backgroundColor: '#6b7b4b',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 'bold',
    transition: 'transform 0.2s',
  },
  section: {
    padding: '80px 20px',
  },
  sectionAlt: {
    padding: '80px 20px',
    backgroundColor: '#6b7b4b',
    color: '#f5efe6',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  sectionTitle: {
    fontSize: '36px',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#5b1f1a',
  },
  sectionTitleLight: {
    fontSize: '36px',
    textAlign: 'center',
    marginBottom: '50px',
    color: '#f5efe6',
  },
  text: {
    fontSize: '18px',
    lineHeight: '1.8',
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto',
  },
  offerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
    marginTop: '40px',
  },
  offerCard: {
    backgroundColor: '#f5efe6',
    padding: '30px',
    borderRadius: '12px',
    textAlign: 'center',
    color: '#5b1f1a',
  },
  offerTitle: {
    fontSize: '20px',
    marginBottom: '15px',
  },
  offerText: {
    fontSize: '16px',
    lineHeight: '1.6',
  },
  offerBanner: {
    padding: '60px 20px',
    backgroundColor: '#f5efe6',
    borderTop: '3px solid #5b1f1a',
    borderBottom: '3px solid #5b1f1a',
  },
  bannerTitle: {
    fontSize: '32px',
    textAlign: 'center',
    marginBottom: '15px',
    color: '#5b1f1a',
  },
  bannerText: {
    fontSize: '20px',
    textAlign: 'center',
    color: '#6b7b4b',
    fontWeight: 'bold',
  },
};

export default Home;

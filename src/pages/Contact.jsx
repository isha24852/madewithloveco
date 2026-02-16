function Contact() {
  const handleWhatsApp = () => {
    window.open('https://wa.me/916381737789', '_blank');
  };

  return (
    <div style={styles.page}>
      <section style={styles.container}>
        <h1 style={styles.title}>Let's Connect</h1>
        <p style={styles.subtitle}>
          We'd love to hear from you and help create something special
        </p>

        <div style={styles.contactCard}>
          <h2 style={styles.cardTitle}>Get in Touch</h2>
          <p style={styles.text}>
            Have a question? Want to customize a gift? Or just want to say hello?
            We're here to make your gifting experience memorable.
          </p>

          <div style={styles.contactMethods}>
            <div style={styles.contactItem}>
              <div style={styles.icon}>💬</div>
              <h3 style={styles.methodTitle}>WhatsApp</h3>
              <p style={styles.methodText}>Chat with us directly</p>
              <button style={styles.whatsappButton} onClick={handleWhatsApp}>
                Message on WhatsApp
              </button>
            </div>

            <div style={styles.contactItem}>
              <div style={styles.icon}>📸</div>
              <h3 style={styles.methodTitle}>Instagram</h3>
              <p style={styles.methodText}>Follow our journey</p>
              <a 
                href="https://instagram.com/madewithloveco._" 
                target="_blank" 
                rel="noopener noreferrer"
                style={styles.instagramLink}
              >
                @madewithloveco._
              </a>
            </div>
          </div>

          <div style={styles.hoursSection}>
            <h3 style={styles.hoursTitle}>Response Time</h3>
            <p style={styles.hoursText}>
              We typically respond within 2-4 hours during business hours.
              Custom orders are made with love and care, usually ready in 3-5 days.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '80vh',
    backgroundColor: '#f5efe6',
    padding: '60px 20px',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    textAlign: 'center',
  },
  title: {
    fontSize: '42px',
    color: '#5b1f1a',
    marginBottom: '15px',
    letterSpacing: '1px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#6b7b4b',
    marginBottom: '50px',
  },
  contactCard: {
    backgroundColor: '#fff',
    padding: '50px 40px',
    borderRadius: '20px',
    boxShadow: '0 10px 40px rgba(91, 31, 26, 0.1)',
  },
  cardTitle: {
    fontSize: '32px',
    color: '#5b1f1a',
    marginBottom: '20px',
  },
  text: {
    fontSize: '17px',
    color: '#6b7b4b',
    lineHeight: '1.7',
    marginBottom: '40px',
  },
  contactMethods: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginBottom: '50px',
  },
  contactItem: {
    padding: '30px 20px',
    backgroundColor: '#f5efe6',
    borderRadius: '12px',
  },
  icon: {
    fontSize: '48px',
    marginBottom: '15px',
  },
  methodTitle: {
    fontSize: '22px',
    color: '#5b1f1a',
    marginBottom: '10px',
  },
  methodText: {
    fontSize: '15px',
    color: '#6b7b4b',
    marginBottom: '20px',
  },
  whatsappButton: {
    padding: '12px 28px',
    fontSize: '16px',
    backgroundColor: '#25D366',
    color: '#fff',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 'bold',
    transition: 'transform 0.2s',
  },
  instagramLink: {
    display: 'inline-block',
    padding: '12px 28px',
    fontSize: '16px',
    backgroundColor: '#5b1f1a',
    color: '#f5efe6',
    textDecoration: 'none',
    borderRadius: '50px',
    fontWeight: 'bold',
    transition: 'transform 0.2s',
  },
  hoursSection: {
    padding: '30px',
    backgroundColor: '#6b7b4b',
    borderRadius: '12px',
    color: '#f5efe6',
  },
  hoursTitle: {
    fontSize: '20px',
    marginBottom: '15px',
  },
  hoursText: {
    fontSize: '16px',
    lineHeight: '1.6',
  },
};

export default Contact;

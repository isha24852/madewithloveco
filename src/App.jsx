import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div style={styles.app}>
        <nav style={styles.nav}>
          <Link to="/" style={styles.logo}>Made With Love Co.</Link>
          <div style={styles.navLinks}>
            <Link to="/" style={styles.navLink}>Home</Link>
            <Link to="/shop" style={styles.navLink}>Shop</Link>
            <Link to="/contact" style={styles.navLink}>Contact</Link>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <footer style={styles.footer}>
          © 2026 Made With Love Co. | Instagram: @madewithloveco._
        </footer>
      </div>
    </Router>
  );
}

const styles = {
  app: {
    fontFamily: "'Playfair Display', Georgia, serif",
    backgroundColor: '#f5efe6',
    color: '#5b1f1a',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: '#5b1f1a',
    color: '#f5efe6',
  },
  logo: {
    fontSize: '20px',
    fontWeight: 'bold',
    letterSpacing: '2px',
    color: '#f5efe6',
    textDecoration: 'none',
  },
  navLinks: {
    display: 'flex',
    gap: '30px',
  },
  navLink: {
    color: '#f5efe6',
    textDecoration: 'none',
    fontSize: '16px',
    transition: 'opacity 0.3s',
  },
  footer: {
    padding: '30px',
    textAlign: 'center',
    fontSize: '14px',
    marginTop: 'auto',
    backgroundColor: '#5b1f1a',
    color: '#f5efe6',
  },
};

export default App;

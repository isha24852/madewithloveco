function Shop() {
  const products = [
    {
      id: 1,
      name: 'Custom Magazine',
      price: '₹499',
      image: 'magazine.jpg',
      description: 'Personalized memory magazine with your photos and stories',
    },
    {
      id: 2,
      name: 'Pipe Cleaner Flowers',
      price: '₹250',
      image: 'flowers.jpg',
      description: 'Handcrafted everlasting flower bouquet',
    },
    {
      id: 3,
      name: 'Gift Hamper',
      price: '₹499',
      image: 'hamper.jpg',
      description: 'Curated gift box with handpicked goodies',
    },
  ];

  const handleOrder = (productName) => {
    const message = `Hi, I'd like to order ${productName} from Made With Love Co.`;
    const whatsappUrl = `https://wa.me/916381737789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div style={styles.page}>
      <section style={styles.header}>
        <h1 style={styles.title}>Our Collection</h1>
        <p style={styles.subtitle}>Handcrafted gifts that speak from the heart</p>
      </section>

      <section style={styles.productsSection}>
        <div style={styles.productGrid}>
          {products.map((product) => (
            <div key={product.id} style={styles.productCard}>
              <div style={styles.imageContainer}>
                <img 
                  src={`/${product.image}`} 
                  alt={product.name} 
                  style={styles.productImage}
                />
              </div>
              <div style={styles.productInfo}>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.productDescription}>{product.description}</p>
                <p style={styles.productPrice}>{product.price}</p>
                <button 
                  style={styles.orderButton}
                  onClick={() => handleOrder(product.name)}
                >
                  Order on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '80vh',
  },
  header: {
    padding: '60px 20px',
    textAlign: 'center',
    backgroundColor: '#f5efe6',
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
  },
  productsSection: {
    padding: '60px 20px',
    backgroundColor: '#fff',
  },
  productGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '40px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  productCard: {
    backgroundColor: '#f5efe6',
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 8px 24px rgba(91, 31, 26, 0.1)',
    transition: 'transform 0.3s',
    cursor: 'pointer',
  },
  imageContainer: {
    width: '100%',
    height: '300px',
    backgroundColor: '#e8dfd0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  productImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  productInfo: {
    padding: '25px',
    textAlign: 'center',
  },
  productName: {
    fontSize: '24px',
    color: '#5b1f1a',
    marginBottom: '10px',
  },
  productDescription: {
    fontSize: '15px',
    color: '#6b7b4b',
    marginBottom: '15px',
    lineHeight: '1.5',
  },
  productPrice: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#5b1f1a',
    marginBottom: '20px',
  },
  orderButton: {
    padding: '12px 32px',
    fontSize: '16px',
    backgroundColor: '#5b1f1a',
    color: '#f5efe6',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
  },
};

export default Shop;

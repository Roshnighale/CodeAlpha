const Footer = () => (
  <footer style={styles.footer}>
    <div className="container" style={styles.inner}>
      <p style={styles.text}>CodeAlpha Internship Project — Full Stack E-commerce Store</p>
      <p style={styles.text}>Built with React, Express &amp; MongoDB</p>
    </div>
  </footer>
);

const styles = {
  footer: {
    borderTop: '1px solid var(--color-line)',
    marginTop: 'auto',
    padding: '28px 0',
  },
  inner: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  text: {
    fontSize: '0.82rem',
    color: 'var(--color-ink-soft)',
    margin: 0,
  },
};

export default Footer;

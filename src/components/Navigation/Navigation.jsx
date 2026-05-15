function Navigation() {
  return (
    <nav style={styles.nav}>
      <a href="/">Главная</a>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    gap: '20px',
    padding: '15px',
    backgroundColor: '#eeeeee',
  },
};

export default Navigation;
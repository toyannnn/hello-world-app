import Navigation from '../components/Navigation/Navigation';
import Container from '../components/Container/Container';

function MainLayout({ children }) {
  return (
    <>
      <Navigation />

      <Container>
        {children}
      </Container>
    </>
  );
}

export default MainLayout;
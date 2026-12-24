import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Privacy } from './pages/Privacy';

function pageFor(path: string) {
  if (path === '/') return <Home />;
  if (path === '/privacy') return <Privacy />;
  return <NotFound />;
}

export function App({ path }: { path: string }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Header />
        <main id="main">{pageFor(path)}</main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  );
}

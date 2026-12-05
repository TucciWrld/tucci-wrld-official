import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { NavBar } from './components/NavBar';
import { Footer } from './components/Footer';
import { BackgroundFX } from './components/BackgroundFX';
import Home from './pages/Home';
import Music from './pages/Music';
import Videos from './pages/Videos';
import Gallery from './pages/Gallery';
import Bio from './pages/Bio';
import Label from './pages/Label';
import Acting from './pages/Acting';
import Tech from './pages/Tech';
import Connect from './pages/Connect';
import Admin from './pages/Admin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="relative min-h-screen text-[#f8f5ef]">
      <BackgroundFX />
      <ScrollToTop />
      <NavBar />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/music" element={<Music />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/bio" element={<Bio />} />
          <Route path="/label" element={<Label />} />
          <Route path="/acting" element={<Acting />} />
          <Route path="/tech" element={<Tech />} />
          <Route path="/connect" element={<Connect />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

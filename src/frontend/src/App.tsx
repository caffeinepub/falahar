import HeroSection from './components/HeroSection';
import MenuHighlights from './components/MenuHighlights';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <MenuHighlights />
      <AboutSection />
      <LocationSection />
      <Footer />
    </div>
  );
}

export default App;

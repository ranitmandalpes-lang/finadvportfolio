import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Calculators from './components/Calculators';
import Resources from './components/Resources';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar />
      <div id="home">
        <Hero />
      </div>
      <About />
      <Services />
      <Calculators />
      <Resources />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

import "./App.css";

import HeroSection from "./components/HeroSection";
import About from "./components/About";
import ProjektekSlider from "./components/Projektek";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App() {

  return (
    <div>

      <HeroSection />
      <About />
      <ProjektekSlider />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

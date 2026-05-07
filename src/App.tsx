import { Navbar } from "./components/Navbar";
import { Hero, VideoBackground } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <VideoBackground />
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
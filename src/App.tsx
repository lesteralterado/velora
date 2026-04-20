import { Navbar } from "./components/Navbar";
import { Hero, VideoBackground } from "./components/Hero";

function App() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden">
      <VideoBackground />
      <Navbar />
      <Hero />
    </main>
  );
}

export default App;
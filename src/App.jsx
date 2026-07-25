import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Landing from "./components/Landing";
import Bouquet from "./components/Bouquet";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  const [view, setView] = useState("landing");
  const musicPlayerRef = useRef(null);

  const handleOpen = () => {
    // Open click se hi music start karein
    if (musicPlayerRef.current) {
      musicPlayerRef.current.play();
    }
    setView("bouquet");
  };

  return (
    <main>
      <AnimatePresence mode="wait">
        {view === "landing" ? (
          <Landing key="landing" onOpen={handleOpen} />
        ) : (
          <Bouquet key="bouquet" onBack={() => setView("landing")} />
        )}
      </AnimatePresence>

      {/* MusicPlayer pure app me hamesha active rahega */}
      <MusicPlayer ref={musicPlayerRef} />
    </main>
  );
}

export default App;
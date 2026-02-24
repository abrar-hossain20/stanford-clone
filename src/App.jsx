import Academics from "./components/Academics";
import CampusNews from "./components/CampusNews";
import Header from "./components/Header";
import Mission from "./components/Mission";
import Navbar from "./components/Navbar";
import { useEffect, useRef, useState } from "react";

function App() {
  const missionRef = useRef(null);
  const [whiteBg, setWhiteBg] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (missionRef.current) {
        const rect = missionRef.current.getBoundingClientRect();
        setWhiteBg(rect.top <= 180);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      <Navbar whiteBg={whiteBg} />
      <Header />
      <div ref={missionRef}>
        <Mission />
      </div>
      <CampusNews />
      <Academics></Academics>
    </div>
  );
}

export default App;

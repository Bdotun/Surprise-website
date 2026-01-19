import React, { useRef, useState } from "react";

function App() {
  const [show, setShow] = useState(false);
  const audioRef = useRef(null);

  const handleClick = () => {
    setShow(true);

    // 🔥 DIRECT USER-TRIGGERED PLAY (browser-safe)
    if (audioRef.current) {
      audioRef.current.volume = 0.6; // soft & sweet
      audioRef.current.play().catch((err) => {
        console.log("Audio blocked:", err);
      });
    }
  };

  return (
    <>
      <div className="background"></div>

      <div className="card">
        {!show ? (
          <>
            <h1>Hey 💕</h1>
            <p>Someone made something special just for you.</p>
            <button onClick={handleClick}>
              Click for the surprise ✨
            </button>
          </>
        ) : (
          <>
            <h1>Good Luck, Moyin 💖</h1>

            <p>
              I know this season might feel tiring, but I want you to remember
              how strong and capable you are. You didn’t come this far by
              accident.
            </p>

            <p>
              I truly believe in you — your intelligence, your resilience, and
              your ability to rise to every challenge.
            </p>

            <p>
              I’m praying that God fills your heart with peace and clarity. May
              everything you’ve worked for reflect beautifully 🙏✨
            </p>

            <strong>
              No matter how it goes, I’m proud of you — always 💫
            </strong>
          </>
        )}

        {/* AUDIO MUST EXIST IN DOM BEFORE CLICK */}
        <audio ref={audioRef} loop preload="auto">
          <source src="/photograph.mp3" type="audio/mpeg" />
        </audio>
      </div>
    </>
  );
}

export default App;

import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/musicPlayer.css";

/* -------------------------------------------------------------------- */
/* Web Audio API Piano Synthesizer                                       */
/* -------------------------------------------------------------------- */

const NOTE_FREQ = {
  C3: 130.81, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25,
};

const PROGRESSION = [
  ["C4", "E4", "G4", "C5", "G4", "E4"],
  ["A3", "C4", "E4", "A4", "E4", "C4"],
  ["F3", "A3", "C4", "F4", "C4", "A3"],
  ["G3", "B3", "D4", "G4", "D4", "B3"],
];

const NOTE_GAP = 1.1;

function playPianoNote(ctx, destination, freq, startTime, velocity = 0.22) {
  if (!ctx || ctx.state !== "running") return;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  osc1.type = "sine";
  osc2.type = "triangle";
  osc1.frequency.value = freq;
  osc2.frequency.value = freq * 2;

  filter.type = "lowpass";
  filter.frequency.value = 1800;
  filter.Q.value = 0.4;

  const gain2 = ctx.createGain();
  gain2.gain.value = 0.18;

  osc1.connect(gain);
  osc2.connect(gain2);
  gain2.connect(gain);
  gain.connect(filter);
  filter.connect(destination);

  const attack = 0.02;
  const decay = 2.4;

  gain.gain.setValueAtTime(0, startTime);
  gain.gain.linearRampToValueAtTime(velocity, startTime + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + attack + decay);

  osc1.start(startTime);
  osc2.start(startTime);
  osc1.stop(startTime + attack + decay + 0.1);
  osc2.stop(startTime + attack + decay + 0.1);
}

const MusicPlayer = forwardRef(function MusicPlayer({ src }, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [volume, setVolume] = useState(0.5);

  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const timeoutRef = useRef(null);
  const stepRef = useRef(0);

  // Volume synchronization
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(volume * 0.7, ctxRef.current.currentTime, 0.05);
    }
  }, [volume]);

  const scheduleSynthLoop = () => {
    stopSynthLoop();
    const lookahead = NOTE_GAP * 1000;

    const tick = () => {
      if (!ctxRef.current || ctxRef.current.state !== "running") return;

      const chord = PROGRESSION[Math.floor(stepRef.current / PROGRESSION[0].length) % PROGRESSION.length];
      const note = chord[stepRef.current % chord.length];
      const freq = NOTE_FREQ[note];

      if (freq) {
        playPianoNote(ctxRef.current, masterGainRef.current, freq, ctxRef.current.currentTime + 0.02);
      }
      stepRef.current += 1;
      timeoutRef.current = window.setTimeout(tick, lookahead);
    };

    tick();
  };

  const stopSynthLoop = () => {
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const startSynth = async () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctxRef.current = new AudioCtx();
      masterGainRef.current = ctxRef.current.createGain();
      masterGainRef.current.gain.value = volume * 0.7;
      masterGainRef.current.connect(ctxRef.current.destination);
    }

    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }

    scheduleSynthLoop();
  };

  const pauseSynth = () => {
    stopSynthLoop();
    if (ctxRef.current && ctxRef.current.state === "running") {
      ctxRef.current.suspend();
    }
  };

  useEffect(() => {
    return () => {
      stopSynthLoop();
      ctxRef.current?.close();
    };
  }, []);

  const playMusic = async () => {
    setIsPlaying(true);
    setExpanded(true);

    if (src && audioRef.current) {
      try {
        await audioRef.current.play();
      } catch (err) {
        console.log("Audio play blocked by browser policy:", err);
      }
      return;
    }

    await startSynth();
  };

  // Expose play method to parent via Ref
  useImperativeHandle(ref, () => ({
    play: playMusic,
  }));

  const togglePlay = () => {
    if (!isPlaying) {
      playMusic();
    } else {
      setIsPlaying(false);
      if (src && audioRef.current) {
        audioRef.current.pause();
      } else {
        pauseSynth();
      }
    }
  };

  return (
    <div className="music-player">
      {src && <audio ref={audioRef} src={src} loop />}

      <AnimatePresence>
        {expanded && (
          <motion.div
            className="music-player__panel"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <input
              type="range"
              className="music-player__volume"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Music volume"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`music-player__toggle ${isPlaying ? "is-playing" : ""}`}
        onClick={togglePlay}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause music" : "Play music"}
      >
        {isPlaying && <span className="music-player__ring" aria-hidden="true" />}
        <motion.span
          key={isPlaying ? "pause" : "play"}
          className="music-player__icon"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {isPlaying ? "❚❚" : "▶"}
        </motion.span>
      </motion.button>
    </div>
  );
});

export default MusicPlayer;
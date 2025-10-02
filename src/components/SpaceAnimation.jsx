import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const SpaceAnimation = () => {
  const [cometKey, setCometKey] = useState(0);

  // Trigger comet animation when astronaut repeats path
  useEffect(() => {
    const interval = setInterval(() => {
      setCometKey((k) => k + 1);
    }, 12000); // match astronaut duration
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}>
      {/* Astronaut floating across the screen */}
      <motion.div
        initial={{ x: -120, y: -120, rotate: 0, scale: 1 }}
        animate={{
          x: [
            0,
            window.innerWidth * 0.25,
            window.innerWidth * 0.5,
            window.innerWidth * 0.75,
            window.innerWidth - 100,
            0,
          ],
          y: [
            0,
            window.innerHeight * 0.25,
            window.innerHeight * 0.5,
            window.innerHeight * 0.75,
            window.innerHeight - 100,
            0,
          ],
          rotate: [0, 90, 180, 270, 360, 0],
          scale: [1, 1.08, 1, 1.05, 1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, repeatType: "loop" }}
        style={{
          position: "absolute",
          width: 90,
          height: 90,
          filter: "drop-shadow(0 0 16px #63b3ed)",
        }}>
        <svg width="90" height="90" viewBox="0 0 90 90" fill="none">
          {/* Helmet with shiny reflection */}
          <circle
            cx="45"
            cy="28"
            r="15"
            fill="#f7fafc"
            stroke="#a0aec0"
            strokeWidth="2"
          />
          <ellipse cx="45" cy="28" rx="9" ry="7" fill="#cbd5e1" opacity="0.5" />
          <ellipse cx="50" cy="22" rx="4" ry="2" fill="#fff" opacity="0.7" />
          {/* Visor reflection */}
          <path
            d="M38 24 Q44 20 52 26"
            stroke="#fff"
            strokeWidth="1.5"
            opacity="0.5"
          />
          {/* Body with colored suit */}
          <rect
            x="37"
            y="43"
            width="16"
            height="20"
            rx="8"
            fill="#e2e8f0"
            stroke="#4299e1"
            strokeWidth="2"
          />
          {/* Belt */}
          <rect x="37" y="56" width="16" height="4" rx="2" fill="#4299e1" />
          {/* Left arm (waving) */}
          <motion.g
            initial={{ rotate: -20 }}
            animate={{ rotate: [-20, 0, -20] }}
            transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}>
            <rect
              x="20"
              y="44"
              width="12"
              height="7"
              rx="3.5"
              fill="#e2e8f0"
              stroke="#4299e1"
              strokeWidth="2"
              transform="rotate(-20 20 44)"
            />
            {/* Glove */}
            <circle
              cx="20"
              cy="47"
              r="4"
              fill="#f6ad55"
              stroke="#a0aec0"
              strokeWidth="1"
            />
          </motion.g>
          {/* Right arm holding flag */}
          <rect
            x="54"
            y="44"
            width="12"
            height="7"
            rx="3.5"
            fill="#e2e8f0"
            stroke="#4299e1"
            strokeWidth="2"
            transform="rotate(20 66 47)"
          />
          {/* Glove */}
          <circle
            cx="66"
            cy="47"
            r="4"
            fill="#f6ad55"
            stroke="#a0aec0"
            strokeWidth="1"
          />
          {/* Flag */}
          <rect x="70" y="35" width="2" height="18" fill="#a0aec0" />
          <rect
            x="72"
            y="35"
            width="10"
            height="8"
            fill="#4299e1"
            stroke="#fff"
            strokeWidth="1"
          />
          <circle cx="77" cy="39" r="2" fill="#f6e05e" />
          {/* Left leg with boot */}
          <rect
            x="37"
            y="63"
            width="6"
            height="14"
            rx="3"
            fill="#e2e8f0"
            stroke="#4299e1"
            strokeWidth="2"
            transform="rotate(-10 37 63)"
          />
          <rect x="37" y="75" width="6" height="5" rx="2.5" fill="#2b6cb0" />
          {/* Right leg with boot */}
          <rect
            x="47"
            y="63"
            width="6"
            height="14"
            rx="3"
            fill="#e2e8f0"
            stroke="#4299e1"
            strokeWidth="2"
            transform="rotate(10 53 70)"
          />
          <rect x="47" y="75" width="6" height="5" rx="2.5" fill="#2b6cb0" />
          {/* Backpack with glow */}
          <rect
            x="33"
            y="48"
            width="7"
            height="12"
            rx="3.5"
            fill="#63b3ed"
            filter="url(#glow)"
          />
          {/* Tether */}
          <path
            d="M33 54 Q10 70 25 90"
            stroke="#4299e1"
            strokeWidth="2"
            fill="none"
          />
          <defs>
            <filter id="glow" x="-10" y="-10" width="40" height="40">
              <feDropShadow
                dx="0"
                dy="0"
                stdDeviation="3"
                flood-color="#63b3ed"
              />
            </filter>
          </defs>
        </svg>
      </motion.div>

      {/* Comet streaking across, appears when astronaut path restarts */}
      <motion.div
        key={cometKey}
        initial={{ x: -100, y: 50, opacity: 0 }}
        animate={{ x: window.innerWidth, y: 120, opacity: [0, 1, 0] }}
        transition={{ duration: 3 }}
        style={{ position: "absolute", width: 60, height: 10 }}>
        <svg width="60" height="10" viewBox="0 0 60 10">
          <ellipse cx="50" cy="5" rx="8" ry="4" fill="#fff" />
          <rect x="0" y="4" width="50" height="2" fill="#a0aec0" />
        </svg>
      </motion.div>

      {/* More twinkling stars, some colored */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0.2, scale: 0.8 }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            repeatType: "loop",
            delay: i * 0.15,
          }}
          style={{
            position: "absolute",
            top: `${Math.random() * 90 + 5}%`,
            left: `${Math.random() * 95}%`,
            width: Math.random() > 0.8 ? 6 : 4,
            height: Math.random() > 0.8 ? 6 : 4,
            borderRadius: "50%",
            background:
              i % 5 === 0 ? "#f6ad55" : i % 7 === 0 ? "#63b3ed" : "#fff",
            boxShadow: "0 0 8px 2px #fff",
          }}
        />
      ))}

      {/* Floating planet with rings */}
      <motion.div
        initial={{ x: "10vw", y: "80vh", scale: 0.8 }}
        animate={{ x: "20vw", y: "70vh", scale: 1 }}
        transition={{ duration: 8, repeat: Infinity, repeatType: "reverse" }}
        style={{ position: "absolute", width: 60, height: 60 }}>
        <svg width="60" height="60" viewBox="0 0 60 60">
          <circle cx="30" cy="30" r="20" fill="#4299e1" />
          <ellipse cx="30" cy="35" rx="24" ry="6" fill="#a0aec0" />
        </svg>
      </motion.div>

      {/* Pulsing moon */}
      <motion.div
        initial={{ x: "80vw", y: "10vh", scale: 0.8, opacity: 0.7 }}
        animate={{ x: "75vw", y: "15vh", scale: 1.1, opacity: 1 }}
        transition={{ duration: 6, repeat: Infinity, repeatType: "reverse" }}
        style={{ position: "absolute", width: 40, height: 40 }}>
        <svg width="40" height="40" viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="16" fill="#f6e05e" />
          <circle cx="26" cy="16" r="4" fill="#f7fafc" />
        </svg>
      </motion.div>
    </div>
  );
};

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

// ================= LAMP STATE PRESETS =================

const lampStates = [
  {
    lamp: "OFF",
    themeColor: "#2a2c30",
    themeGlowRGB: "42, 44, 48",
    shadeColor: "#2c2c2c",
    bulbColor: "#1a1a1a",
    lightOpacity: 0,
    btnBg: "#2a2c30",
    btnText: "#888",
    faceAwake: false,
  },
  {
    lamp: "ON",
    themeColor: "#22c55e",
    themeGlowRGB: "34, 197, 94",
    shadeColor: "#6c8c73",
    bulbColor: "#e6ffe6",
    lightOpacity: 0.15,
    btnBg: "#22c55e",
    btnText: "#fff",
    faceAwake: true,
  },
  {
    lamp: "OFF",
    themeColor: "#2a2c30",
    themeGlowRGB: "42, 44, 48",
    shadeColor: "#2c2c2c",
    bulbColor: "#1a1a1a",
    lightOpacity: 0,
    btnBg: "#2a2c30",
    btnText: "#888",
    faceAwake: false,
  },
  {
    lamp: "ON",
    themeColor: "#f97316",
    themeGlowRGB: "249, 115, 22",
    shadeColor: "#947463",
    bulbColor: "#fff0e6",
    lightOpacity: 0.15,
    btnBg: "#f97316",
    btnText: "#fff",
    faceAwake: true,
  },
];

const LampLogin = () => {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [stateIndex, setStateIndex] = useState(0);
  const [isPulling, setIsPulling] = useState(false);

  const current = lampStates[stateIndex];
  const isLit = current.lamp === "ON";

  const toggleLamp = () => {

    setIsPulling(true);
    setTimeout(() => setIsPulling(false), 150);

    setStateIndex((prev) => (prev + 1) % lampStates.length);
  };

  const handleLogin = (e) => {

    e.preventDefault();

    if (username === "admin" && password === "123") {
      navigate("/dashboard");
    } else {
      setError("Invalid username or password");
    }

  };

  return (

    <div
      className="page"
      style={{
        "--theme-color": current.themeColor,
        "--theme-glow-rgb": current.themeGlowRGB,
        "--shade-color": current.shadeColor,
        "--bulb-color": current.bulbColor,
        "--light-opacity": current.lightOpacity,
        "--btn-bg": current.btnBg,
        "--btn-text-color": current.btnText,
      }}
    >

      <div className="container">

        {/* LAMP SECTION */}

        <div className="lamp-section">

          <div className="lamp-ambient-glow"></div>

          <svg
            className="lamp-svg"
            viewBox="0 0 300 450"
            xmlns="http://www.w3.org/2000/svg"
          >

            <defs>
              <linearGradient id="lightConeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <clipPath id="mouthClip">
                <path d="M 125 155 Q 150 190 175 155 Z" />
              </clipPath>
            </defs>

            <polygon
              points="90,180 210,180 320,450 -20,450"
              fill="url(#lightConeGrad)"
              className="light-cone"
            />

            <ellipse cx="150" cy="400" rx="60" ry="15" fill="#151515" />
            <ellipse cx="150" cy="395" rx="60" ry="15" fill="#3a3c40" />

            <rect x="140" y="180" width="20" height="220" fill="#2a2c30" />
            <rect x="142" y="180" width="8" height="220" fill="#4a4c50" />

            <ellipse cx="150" cy="175" rx="90" ry="20" className="shade-inner" />

            <g
              className="pull-string-group"
              onClick={toggleLamp}
              style={{
                transform: isPulling ? "translateY(15px)" : "translateY(0)",
              }}
            >
              <line x1="105" y1="180" x2="105" y2="280" stroke="#555" strokeWidth="3" />
              <line
                x1="105"
                y1="280"
                x2="105"
                y2="310"
                stroke="#888"
                strokeWidth="6"
                strokeLinecap="round"
                className="string-handle"
              />
            </g>

            <path
              d="M 95 60 Q 150 45 205 60 L 240 175 Q 150 195 60 175 Z"
              className="shade-main"
            />

            <g className="face-sleep" style={{ opacity: isLit ? 0 : 1 }}>
              <path d="M 115 130 Q 125 140 135 130" stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 165 130 Q 175 140 185 130" stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round" />
            </g>

            <g className="face-awake" style={{ opacity: isLit ? 1 : 0 }}>
              <path d="M 115 130 Q 125 115 135 130" stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round" />
              <path d="M 165 130 Q 175 115 185 130" stroke="#111" strokeWidth="4" fill="none" strokeLinecap="round" />
              <g>
                <path d="M 125 155 Q 150 190 175 155 Z" fill="#111" />
                <path
                  d="M 140 165 Q 150 190 160 165 Z"
                  fill="#f87171"
                  clipPath="url(#mouthClip)"
                />
              </g>
            </g>

          </svg>

        </div>

        {/* LOGIN SECTION */}

        <div className="login-section">

          <div className="login-card">

            <h2>Welcome Back</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleLogin}>

              <div className="input-group">
                <label>Username</label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                />
              </div>

              <div className="input-group">
                <label>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" className="login-btn">
                Login
              </button>

            </form>

            <a href="#" className="forgot-pass" onClick={(e) => e.preventDefault()}>
              Forgot Password?
            </a>

          </div>

        </div>

      </div>

    </div>

  );

};

export default LampLogin;
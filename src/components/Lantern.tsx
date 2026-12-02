
function Lantern() {
  return (
    <div className="lantern-container">
      <svg
        className="lantern"
        viewBox="0 0 200 300"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="lantern-glass">
            <stop offset="0%" stopColor="#ffcf24" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffcf24" stopOpacity="0.02" />
          </radialGradient>

          <linearGradient
            id="flame-gradient"
            x1="0%"
            y1="100%"
            x2="0%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ff8c00" />
            <stop offset="50%" stopColor="#ffcf24" />
            <stop offset="100%" stopColor="#fff4bd" />
          </linearGradient>

          <filter id="flame-glow">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Hanging handle */}
          <path d="M70 55 V32 A30 30 0 0 1 130 32 V55" />

          {/* Lantern roof */}
          <path d="M65 55 H135 L150 75 H50 Z" />

          <rect x="55" y="75" width="90" height="12" rx="3" />

          {/* Outer supporting frame */}
          <path d="M55 87 C15 130 20 205 55 230" />
          <path d="M145 87 C185 130 180 205 145 230" />

          {/* Glass chamber */}
          <path
            d="M70 87 C50 130 50 190 70 225 H130
               C150 190 150 130 130 87 Z"
            fill="url(#lantern-glass)"
          />

          {/* Protective wires */}
          <path d="M70 95 L130 215" opacity="0.35" />
          <path d="M130 95 L70 215" opacity="0.35" />

          {/* Burner */}
          <rect x="82" y="215" width="36" height="12" rx="3" />

          {/* Lantern base */}
          <path d="M55 230 H145 L160 250 H40 Z" />

          <rect x="40" y="250" width="120" height="25" rx="5" />

          <path d="M50 260 H150" opacity="0.5" />

          {/* Fuel adjustment knob */}
          <path d="M160 258 H174" />
          <circle cx="178" cy="258" r="5" />
        </g>

        {/* Flame illumination */}
        <ellipse
          className="flame-halo"
          cx="100"
          cy="187"
          rx="24"
          ry="35"
          fill="#ffcf24"
          opacity="0.5"
          filter="url(#flame-glow)"
        />

        {/* Animated flame */}
        <g className="lantern-flame">
          <path
            d="M100 215
               C65 200 85 178 104 150
               C98 177 132 195 100 215 Z"
            fill="url(#flame-gradient)"
          />

          <path
            d="M100 211
               C88 201 98 190 103 181
               C105 193 115 204 100 211 Z"
            fill="#fff8dc"
          />
        </g>
      </svg>
    </div>
  );
}

export default Lantern;

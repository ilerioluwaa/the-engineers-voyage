
export default function NauticalTelescope() {
  const stars = [
    { x: 320, y: 30, radius: 2 },
    { x: 355, y: 65, radius: 1.5 },
    { x: 280, y: 15, radius: 1.3 },
    { x: 380, y: 105, radius: 1.8 },
    { x: 70, y: 40, radius: 1.5 },
    { x: 110, y: 75, radius: 1.2 },
    { x: 45, y: 110, radius: 1.4 },
    { x: 240, y: 35, radius: 1.5 },
    { x: 340, y: 120, radius: 1.2 },
    { x: 155, y: 20, radius: 1.3 },
  ];

  return (
    <div
      className="nautical-telescope"
      aria-hidden="true"
    >
      <svg
        className="telescope-svg"
        viewBox="0 0 400 340"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="telescopeBeam">
            <stop
              offset="0%"
              stopColor="#ffcc00"
              stopOpacity="0.12"
            />

            <stop
              offset="100%"
              stopColor="#ffcc00"
              stopOpacity="0"
            />
          </linearGradient>

          <linearGradient
            id="telescopeMetal"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopColor="#30270c"
            />

            <stop
              offset="50%"
              stopColor="#111111"
            />

            <stop
              offset="100%"
              stopColor="#1b180d"
            />
          </linearGradient>
        </defs>

        {/* Distant stars */}

        <g className="telescope-stars">
          {stars.map((star, index) => (
            <circle
              key={index}
              className="telescope-star"
              cx={star.x}
              cy={star.y}
              r={star.radius}
              fill="currentColor"
              style={{
                animationDelay: `${index * 0.4}s`,
              }}
            />
          ))}

          <g
            className="telescope-star"
            stroke="currentColor"
            strokeWidth="1.3"
          >
            <path d="M350 12 V30" />
            <path d="M341 21 H359" />
          </g>

          <g
            className="telescope-star"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M85 12 V24" />
            <path d="M79 18 H91" />
          </g>
        </g>

        {/* Telescope tripod */}

        <g
          className="telescope-tripod"
          fill="#111111"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        >
          <path
            d="
              M193 158
              L125 300
              L137 300
              L207 158
              Z
            "
          />

          <path
            d="
              M193 158
              L263 300
              L275 300
              L207 158
              Z
            "
          />

          <path
            d="
              M195 160
              V310
              H205
              V160
              Z
            "
          />

          <path
            d="M155 235 H245"
            fill="none"
            opacity="0.5"
          />

          <rect
            x="118"
            y="299"
            width="25"
            height="6"
            rx="2"
          />

          <rect
            x="257"
            y="299"
            width="25"
            height="6"
            rx="2"
          />

          <rect
            x="188"
            y="309"
            width="24"
            height="6"
            rx="2"
          />
        </g>

        {/* Moving telescope barrel */}

        <g className="telescope-pivot">
          <g transform="rotate(-28 200 140)">

            {/* Light beam */}

            <path
              className="telescope-beam"
              d="
                M315 110
                L395 75
                L395 205
                L315 170
                Z
              "
              fill="url(#telescopeBeam)"
            />

            {/* Main barrel */}

            <rect
              x="90"
              y="118"
              width="195"
              height="44"
              rx="5"
              fill="url(#telescopeMetal)"
              stroke="currentColor"
              strokeWidth="2.5"
            />

            {/* Barrel detailing */}

            <g
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.65"
            >
              <path d="M110 119 V161" />
              <path d="M120 119 V161" />
              <path d="M260 119 V161" />
              <path d="M270 119 V161" />

              <path
                d="M135 127 H245"
                opacity="0.4"
              />
            </g>

            {/* Objective lens */}

            <rect
              x="280"
              y="109"
              width="30"
              height="62"
              rx="4"
              fill="#17140b"
              stroke="currentColor"
              strokeWidth="2"
            />

            <rect
              x="307"
              y="104"
              width="12"
              height="72"
              rx="3"
              fill="#30270c"
              stroke="currentColor"
              strokeWidth="2"
            />

            <ellipse
              className="telescope-lens"
              cx="319"
              cy="140"
              rx="5"
              ry="29"
              fill="#ffcc00"
              fillOpacity="0.12"
              stroke="currentColor"
              strokeWidth="1.5"
            />

            {/* Eyepiece */}

            <rect
              x="60"
              y="129"
              width="32"
              height="22"
              rx="3"
              fill="#111111"
              stroke="currentColor"
              strokeWidth="2"
            />

            <rect
              x="49"
              y="124"
              width="13"
              height="32"
              rx="3"
              fill="#30270c"
              stroke="currentColor"
              strokeWidth="2"
            />

            {/* Focus adjustment */}

            <circle
              cx="150"
              cy="166"
              r="9"
              fill="#111111"
              stroke="currentColor"
              strokeWidth="2"
            />

            <circle
              cx="150"
              cy="166"
              r="3"
              fill="currentColor"
            />
          </g>
        </g>

        {/* Central mounting joint */}

        <g
          fill="#111111"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle
            cx="200"
            cy="150"
            r="17"
          />

          <circle
            cx="200"
            cy="150"
            r="10"
          />

          <circle
            cx="200"
            cy="150"
            r="4"
            fill="currentColor"
          />
        </g>
      </svg>
    </div>
  );
}

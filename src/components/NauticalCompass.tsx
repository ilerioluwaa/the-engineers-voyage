
export default function NauticalCompass() {

  const cardinalDirections = [
    { label: 'N', x: 150, y: 26 },
    { label: 'E', x: 282, y: 155 },
    { label: 'S', x: 150, y: 285 },
    { label: 'W', x: 18, y: 155 },
  ];

  const mainDirections = [0, 90, 180, 270];

  const secondaryDirections = [45, 135, 225, 315];

  return (
    <div
      className="nautical-compass"
      aria-hidden="true"
    >
      <svg
        className="nautical-compass-svg"
        viewBox="0 0 300 300"
        xmlns="http://www.w3.org/2000/svg"
      >

        {/* Outer compass rings */}

        <circle
          cx="150"
          cy="150"
          r="112"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.4"
        />

        <circle
          cx="150"
          cy="150"
          r="100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />

        <circle
          cx="150"
          cy="150"
          r="87"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          opacity="0.5"
        />

        {/* Navigational degree markings */}

        {Array.from({ length: 72 }, (_, index) => (
          <line
            key={index}
            x1="150"
            y1="50"
            x2="150"
            y2={index % 6 === 0 ? 61 : 55}
            stroke="currentColor"
            strokeWidth={index % 6 === 0 ? 1.5 : 0.6}
            transform={`rotate(${index * 5} 150 150)`}
          />
        ))}

        {/* Secondary compass directions */}

        {secondaryDirections.map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} 150 150)`}
          >
            <path
              d="M150 94 L159 138 L150 150 L141 138 Z"
              fill="currentColor"
              opacity="0.35"
            />
          </g>
        ))}

        {/* Traditional compass rose */}

        {mainDirections.map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} 150 150)`}
          >
            <path
              d="M150 72 L164 136 L150 150 Z"
              fill="currentColor"
            />

            <path
              d="M150 72 L136 136 L150 150 Z"
              fill="currentColor"
              fillOpacity="0.3"
              stroke="currentColor"
              strokeWidth="0.6"
            />
          </g>
        ))}

        {/* Inner compass ring */}

        <circle
          cx="150"
          cy="150"
          r="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.4"
        />

        {/* Animated compass needle */}

        <g className="compass-needle">

          <path
            d="M150 66 L162 150 L150 234 L138 150 Z"
            fill="#090909"
            stroke="currentColor"
            strokeWidth="1.5"
          />

          <path
            d="M150 66 L162 150 L138 150 Z"
            fill="currentColor"
          />

          <path
            d="M150 234 L162 150 L138 150 Z"
            fill="currentColor"
            fillOpacity="0.15"
          />

        </g>

        {/* Central pivot */}

        <circle
          cx="150"
          cy="150"
          r="9"
          fill="#090909"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        <circle
          cx="150"
          cy="150"
          r="4"
          fill="currentColor"
        />

        {/* Cardinal direction labels */}

        {cardinalDirections.map((direction) => (
          <text
            key={direction.label}
            x={direction.x}
            y={direction.y}
            fill="currentColor"
            fontSize="14"
            fontFamily="Georgia, serif"
            fontWeight="600"
            textAnchor="middle"
          >
            {direction.label}
          </text>
        ))}

      </svg>
    </div>
  );
}

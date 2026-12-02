
function DrumWatermark() {
  return (
    <div
      className="drum-watermark"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 420"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Drum head */}
        <ellipse
          cx="150"
          cy="60"
          rx="125"
          ry="35"
        />

        <ellipse
          cx="150"
          cy="60"
          rx="112"
          ry="26"
        />

        {/* Upper rim */}
        <path d="M25 60 L30 80" />
        <path d="M275 60 L270 80" />

        <path
          d="M30 80
             C65 120 235 120 270 80"
        />

        {/* Main drum body */}
        <path
          d="M30 80
             C35 155 70 210 110 235"
        />

        <path
          d="M270 80
             C265 155 230 210 190 235"
        />

        {/* Traditional rope tension system */}
        {Array.from({ length: 11 }, (_, index) => {
          const topX = 40 + index * 22;
          const bottomX = 112 + index * 7.6;

          return (
            <g key={index}>
              <path
                d={`M${topX} 90
                    Q${topX} 170
                    ${bottomX} 235`}
              />

              {index < 10 && (
                <path
                  d={`M${topX} 90
                      L${bottomX + 7.6} 235`}
                />
              )}
            </g>
          );
        })}

        {/* Narrow waist */}
        <ellipse
          cx="150"
          cy="235"
          rx="40"
          ry="12"
        />

        <path d="M110 235 L110 280" />
        <path d="M190 235 L190 280" />

        <ellipse
          cx="150"
          cy="280"
          rx="40"
          ry="12"
        />

        {/* Flared wooden base */}
        <path
          d="M110 280
             C105 320 85 355 65 380"
        />

        <path
          d="M190 280
             C195 320 215 355 235 380"
        />

        <ellipse
          cx="150"
          cy="380"
          rx="85"
          ry="23"
        />

        <path
          d="M72 365
             Q150 400 228 365"
        />

        <path
          d="M80 350
             Q150 380 220 350"
        />

        {/* Decorative carved patterns */}
        <path
          d="M110 295
             L205 345
             L150 365
             L95 345
             L190 295"
        />

        <path
          d="M150 295
             L185 330
             L150 355
             L115 330 Z"
        />

        <path d="M150 305 L150 345" />
        <path d="M125 330 H175" />
      </svg>
    </div>
  );
}

export default DrumWatermark;

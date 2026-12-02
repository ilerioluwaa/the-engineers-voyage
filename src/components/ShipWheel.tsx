
function ShipWheel() {
  const spokes = Array.from(
    { length: 8 },
    (_, index) => index * 45
  );

  return (
    <svg
      className="ship-wheel"
      viewBox="0 0 600 600"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g transform="translate(300 300)">

        {/* Wheel spokes and handles */}
        {spokes.map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle})`}
            fill="currentColor"
          >
            <rect
              x="-10"
              y="-245"
              width="20"
              height="245"
              rx="5"
            />

            <rect
              x="-17"
              y="-285"
              width="34"
              height="65"
              rx="17"
            />
          </g>
        ))}

        {/* Outer wheel rim */}
        <circle
          r="210"
          fill="none"
          stroke="currentColor"
          strokeWidth="28"
        />

        {/* Inner decorative rim */}
        <circle
          r="185"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />

        {/* Central hub */}
        <circle
          r="48"
          fill="currentColor"
        />

        <circle
          r="23"
          fill="#080808"
        />

        <circle
          r="10"
          fill="currentColor"
        />

      </g>
    </svg>
  );
}

export default ShipWheel;


interface GearProps {
  cx: number;
  cy: number;
  radius: number;
  teeth: number;
  className: string;
}

function Gear({
  cx,
  cy,
  radius,
  teeth,
  className,
}: GearProps) {
  const points: string[] = [];

  for (let i = 0; i < teeth * 4; i++) {
    const angle = (i * Math.PI * 2) / (teeth * 4);

    const currentRadius =
      i % 4 === 1 || i % 4 === 2
        ? radius
        : radius * 0.82;

    const x = cx + Math.cos(angle) * currentRadius;
    const y = cy + Math.sin(angle) * currentRadius;

    points.push(`${x},${y}`);
  }

  return (
    <g className={className}>
      {/* Outer gear teeth */}
      <polygon
        points={points.join(' ')}
        fill="currentColor"
      />

      {/* Inner gear opening */}
      <circle
        cx={cx}
        cy={cy}
        r={radius * 0.63}
        fill="var(--color-background, #090909)"
        stroke="currentColor"
        strokeWidth="2"
      />

      {/* Mechanical spokes */}
      {Array.from({ length: 5 }, (_, index) => (
        <rect
          key={index}
          x={cx - radius * 0.07}
          y={cy - radius * 0.65}
          width={radius * 0.14}
          height={radius * 0.65}
          fill="currentColor"
          transform={`rotate(${index * 72} ${cx} ${cy})`}
        />
      ))}

      {/* Central hub */}
      <circle
        cx={cx}
        cy={cy}
        r={radius * 0.25}
        fill="currentColor"
      />

      {/* Central shaft opening */}
      <circle
        cx={cx}
        cy={cy}
        r={radius * 0.12}
        fill="var(--color-background, #090909)"
      />
    </g>
  );
}

function MechanicalGears() {
  return (
    <div
      className="mechanical-gears"
      aria-hidden="true"
    >
      <svg
        className="mechanical-gears-svg"
        viewBox="0 0 400 280"
        xmlns="http://www.w3.org/2000/svg"
      >
        <Gear
          cx={140}
          cy={155}
          radius={110}
          teeth={18}
          className="gear gear-large"
        />

        <Gear
          cx={290}
          cy={90}
          radius={73.33}
          teeth={12}
          className="gear gear-small"
        />
      </svg>
    </div>
  );
}

export default MechanicalGears;

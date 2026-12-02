
function OceanWaves() {
  return (
    <div className="ocean" aria-hidden="true">

      {/* Distant wave */}
      <svg
        className="ocean-wave wave-back"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 100
             Q180 20 360 100
             T720 100
             T1080 100
             T1440 100
             V320 H0 Z"
          fill="#8C7010"
        />
      </svg>

      {/* Middle wave */}
      <svg
        className="ocean-wave wave-middle"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 140
             Q180 60 360 140
             T720 140
             T1080 140
             T1440 140
             V320 H0 Z"
          fill="#D4A910"
        />
      </svg>

      {/* Foreground wave */}
      <svg
        className="ocean-wave wave-front"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0 190
             Q180 110 360 190
             T720 190
             T1080 190
             T1440 190
             V320 H0 Z"
          fill="#FACC15"
        />
      </svg>

    </div>
  );
}

export default OceanWaves;

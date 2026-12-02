
export default function NauticalAnchor() {
  return (
    <div className="nautical-anchor" aria-hidden="true">

      <svg
        className="nautical-anchor-svg"
        viewBox="0 0 340 300"
        xmlns="http://www.w3.org/2000/svg"
      >

        <g className="anchor-body">

          {/* Anchor ring */}

          <circle
            cx="170"
            cy="39"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />

          <circle
            cx="170"
            cy="39"
            r="11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Anchor shaft */}

          <path
            d="M165 57 V231 H175 V57"
            fill="#111111"
            stroke="currentColor"
            strokeWidth="2"
          />

          {/* Horizontal stock */}

          <rect
            x="120"
            y="88"
            width="100"
            height="12"
            rx="3"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="2"
          />

          {/* Anchor arms */}

          <path
            d="
              M170 250
              C105 250 65 210 59 149
              M170 250
              C235 250 275 210 281 149
            "
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <path
            d="
              M170 231
              C115 231 89 195 78 160
              M170 231
              C225 231 251 195 262 160
            "
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />

          {/* Anchor flukes */}

          <path
            d="
              M46 172
              L59 136
              L93 158
              L72 161
              Z

              M294 172
              L281 136
              L247 158
              L268 161
              Z
            "
            fill="#111111"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Anchor crown */}

          <path
            d="M160 241 L170 265 L180 241"
            fill="#111111"
            stroke="currentColor"
            strokeWidth="2"
          />

          {/* Nautical rope */}

          <g
            className="anchor-rope"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
          >

            <path
              d="
                M184 47
                C228 65 123 95 183 115
                S128 161 182 181
                S152 213 170 240
              "
              strokeWidth="4"
              opacity="0.55"
            />

            <path
              d="
                M189 47
                C233 65 128 95 188 115
                S133 161 187 181
                S157 213 175 240
              "
              strokeWidth="1"
              opacity="0.4"
            />

          </g>

        </g>

      </svg>

    </div>
  );
}

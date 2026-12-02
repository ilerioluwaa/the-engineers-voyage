
function CaptainsLog() {

  const pageLines = Array.from(
    { length: 6 },
    (_, index) => index
  );

  return (
    <div
      className="captains-log"
      aria-hidden="true"
    >

      <svg
        className="captains-log-svg"
        viewBox="0 0 360 240"
        xmlns="http://www.w3.org/2000/svg"
      >

        {/* Book cover */}

        <path
          d="
            M40 58
            V195
            Q110 177 180 209
            Q250 177 320 195
            V58
          "
          fill="#0d0d0d"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />


        {/* Left page */}

        <path
          d="
            M180 55
            Q120 25 48 48
            L48 186
            Q115 165 180 198
            Z
          "
          fill="#111111"
          stroke="currentColor"
          strokeWidth="1.5"
        />


        {/* Right page */}

        <path
          d="
            M180 55
            Q240 25 312 48
            L312 186
            Q245 165 180 198
            Z
          "
          fill="#111111"
          stroke="currentColor"
          strokeWidth="1.5"
        />


        {/* Left page border */}

        <path
          d="
            M58 59
            Q118 42 168 66
            V181
            Q113 158 58 175
            Z
          "
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />


        {/* Right page border */}

        <path
          d="
            M192 66
            Q242 42 302 59
            V175
            Q247 158 192 181
            Z
          "
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />


        {/* Book spine */}

        <line
          x1="180"
          y1="55"
          x2="180"
          y2="198"
          stroke="currentColor"
          strokeWidth="1.5"
        />


        {/* Left page title */}

        <text
          x="113"
          y="78"
          fill="currentColor"
          fontFamily="Georgia, serif"
          fontSize="12"
          letterSpacing="1.5"
          textAnchor="middle"
        >
          CAPTAIN'S
        </text>


        {/* Right page title */}

        <text
          x="247"
          y="78"
          fill="currentColor"
          fontFamily="Georgia, serif"
          fontSize="12"
          letterSpacing="1.5"
          textAnchor="middle"
        >
          LOGBOOK
        </text>


        {/* Left page writing */}

        {pageLines.map((index) => (

          <path
            key={`left-${index}`}
            d={`
              M70 ${95 + index * 12}
              Q118 ${83 + index * 12}
              156 ${101 + index * 12}
            `}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />

        ))}


        {/* Right page writing */}

        {pageLines.map((index) => (

          <path
            key={`right-${index}`}
            d={`
              M204 ${101 + index * 12}
              Q245 ${83 + index * 12}
              290 ${95 + index * 12}
            `}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />

        ))}


        {/* Animated turning page */}

        <g className="logbook-turning-page">

          <path
            d="
              M180 55
              Q240 25 312 48
              L312 186
              Q245 165 180 198
              Z
            "
            fill="#15130c"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.7"
          />

          {pageLines.map((index) => (

            <path
              key={`turning-${index}`}
              d={`
                M195 ${83 + index * 15}
                Q245 ${65 + index * 15}
                295 ${77 + index * 15}
              `}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="0.8"
            />

          ))}

        </g>


        {/* Golden bookmark */}

        <g className="logbook-bookmark">

          <path
            d="
              M165 48
              Q180 42 195 48
              V116
              L180 105
              L165 116
              Z
            "
            fill="currentColor"
            fillOpacity="0.2"
            stroke="currentColor"
            strokeWidth="1"
          />

        </g>

      </svg>

    </div>
  );
}

export default CaptainsLog;

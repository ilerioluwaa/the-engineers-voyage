
function FlowchartDiagram() {
  return (
    <div className="flowchart-diagram">
      <svg
        className="architecture-diagram-svg"
        viewBox="0 0 800 850"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Proposed banking withdrawal transaction flowchart"
      >
        <defs>
          <marker
            id="flowchart-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path d="M0 0 L8 3 L0 6 Z" fill="#ffcc00" />
          </marker>
        </defs>

        {/* Flowchart connections */}

        <g
          fill="none"
          stroke="#ffcc00"
          strokeWidth="1.5"
          markerEnd="url(#flowchart-arrow)"
        >
          <path d="M400 70 V110" />
          <path d="M400 170 V210" />
          <path d="M400 330 V390" />
          <path d="M560 270 H680 V590" />
          <path d="M560 450 H680 V590" />
          <path d="M400 510 V590" />
          <path d="M400 650 V690" />
          <path d="M400 750 V790" />
          <path d="M680 650 V770 H400 V790" />
        </g>

        {/* Flowchart shapes */}

        <g
          fill="#121212"
          stroke="#ffcc00"
          strokeOpacity="0.65"
          strokeWidth="1.5"
        >
          {/* Start */}
          <rect
            x="310"
            y="20"
            width="180"
            height="50"
            rx="25"
          />

          {/* User input */}
          <path d="M265 110 H565 L535 170 H235 Z" />

          {/* Input validation */}
          <path d="M400 210 L560 270 L400 330 L240 270 Z" />

          {/* Balance verification */}
          <path d="M400 390 L560 450 L400 510 L240 450 Z" />

          {/* Process withdrawal */}
          <rect
            x="260"
            y="590"
            width="280"
            height="60"
            rx="5"
          />

          {/* Error handling */}
          <rect
            x="590"
            y="590"
            width="180"
            height="60"
            rx="5"
          />

          {/* Display confirmation */}
          <path d="M275 690 H555 L525 750 H245 Z" />

          {/* End */}
          <rect
            x="310"
            y="790"
            width="180"
            height="50"
            rx="25"
          />
        </g>

        {/* Flowchart text */}

        <g
          fill="#ffffff"
          fontSize="15"
          textAnchor="middle"
        >
          <text x="400" y="51">
            START
          </text>

          <text x="400" y="145">
            Enter withdrawal amount
          </text>

          <text x="400" y="265">
            Is the amount
          </text>

          <text x="400" y="285">
            valid and positive?
          </text>

          <text x="400" y="445">
            Are sufficient
          </text>

          <text x="400" y="465">
            funds available?
          </text>

          <text x="400" y="615">
            Process withdrawal
          </text>

          <text x="400" y="635">
            Update account balance
          </text>

          <text x="680" y="615">
            Reject transaction
          </text>

          <text x="680" y="635">
            Display error
          </text>

          <text x="400" y="725">
            Display confirmation
          </text>

          <text x="400" y="821">
            END
          </text>
        </g>

        {/* Decision labels */}

        <g
          fill="#ffcc00"
          fontSize="13"
          fontWeight="600"
        >
          <text x="415" y="360">
            YES
          </text>

          <text x="580" y="258">
            NO
          </text>

          <text x="415" y="550">
            YES
          </text>

          <text x="580" y="438">
            NO
          </text>
        </g>
      </svg>
    </div>
  );
}

export default FlowchartDiagram;

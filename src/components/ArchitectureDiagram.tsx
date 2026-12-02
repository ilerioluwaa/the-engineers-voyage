
function ArchitectureDiagram() {
  const layers = [
    {
      id: 1,
      title: 'Presentation Layer',
      subtitle: 'Command-Line Interface',
      components: [
        'User Input',
        'Menus',
        'Output Display',
      ],
    },
    {
      id: 2,
      title: 'Application Layer',
      subtitle: 'Application Coordination',
      components: [
        'Account Management',
        'Transaction Services',
        'Authentication',
      ],
    },
    {
      id: 3,
      title: 'Business Logic Layer',
      subtitle: 'Core Banking Operations',
      components: [
        'Deposit',
        'Withdrawal',
        'Transfer',
      ],
    },
    {
      id: 4,
      title: 'Data Access Layer',
      subtitle: 'Persistence Management',
      components: [
        'Repositories',
        'SQL Queries',
        'Data Mapping',
      ],
    },
    {
      id: 5,
      title: 'Database Layer',
      subtitle: 'Persistent Data Storage',
      components: [
        'Accounts',
        'Customers',
        'Transactions',
      ],
    },
  ];

  return (
    <div className="system-architecture-diagram">

      <svg
        className="architecture-diagram-svg"
        viewBox="0 0 800 740"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Proposed layered banking management system architecture"
      >

        <defs>

          <marker
            id="architecture-arrow"
            markerWidth="10"
            markerHeight="10"
            refX="8"
            refY="3"
            orient="auto"
          >
            <path
              d="M0 0 L8 3 L0 6 Z"
              fill="#ffcc00"
            />
          </marker>

        </defs>


        {/* Architecture layers */}

        {layers.map((layer, index) => {

          const y = 20 + index * 145;

          return (
            <g
              key={layer.id}
              className="architecture-layer"
            >

              {/* Layer container */}

              <rect
                x="70"
                y={y}
                width="660"
                height="115"
                rx="8"
                fill="#121212"
                stroke="#ffcc00"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />


              {/* Layer number */}

              <text
                x="90"
                y={y + 25}
                fill="#ffcc00"
                fontSize="11"
                letterSpacing="2"
              >
                LAYER {String(layer.id).padStart(2, '0')}
              </text>


              {/* Layer title */}

              <text
                x="400"
                y={y + 27}
                fill="#ffffff"
                fontSize="18"
                fontWeight="600"
                textAnchor="middle"
              >
                {layer.title}
              </text>


              {/* Layer description */}

              <text
                x="400"
                y={y + 48}
                fill="#999999"
                fontSize="12"
                textAnchor="middle"
              >
                {layer.subtitle}
              </text>


              {/* Internal components */}

              {layer.components.map(
                (component, componentIndex) => {

                  const x =
                    100 + componentIndex * 205;

                  return (
                    <g key={component}>

                      <rect
                        x={x}
                        y={y + 65}
                        width="190"
                        height="32"
                        rx="4"
                        fill="#ffcc00"
                        fillOpacity="0.04"
                        stroke="#ffcc00"
                        strokeOpacity="0.25"
                      />

                      <text
                        x={x + 95}
                        y={y + 85}
                        fill="#dddddd"
                        fontSize="12"
                        textAnchor="middle"
                      >
                        {component}
                      </text>

                    </g>
                  );
                }
              )}


              {/* Communication arrow */}

              {index < layers.length - 1 && (

                <line
                  x1="400"
                  y1={y + 115}
                  x2="400"
                  y2={y + 143}
                  stroke="#ffcc00"
                  strokeWidth="1.5"
                  markerEnd="url(#architecture-arrow)"
                />

              )}

            </g>
          );
        })}

      </svg>

    </div>
  );
}

export default ArchitectureDiagram;

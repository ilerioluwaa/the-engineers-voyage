
interface UMLClassProps {
  x: number;
  y: number;
  width: number;
  name: string;
  attributes: string[];
  methods: string[];
}

function UMLClass({
  x,
  y,
  width,
  name,
  attributes,
  methods,
}: UMLClassProps) {

  const headerHeight = 45;
  const rowHeight = 25;

  const attributesHeight =
    attributes.length * rowHeight + 20;

  const methodsHeight =
    methods.length * rowHeight + 20;

  const totalHeight =
    headerHeight +
    attributesHeight +
    methodsHeight;

  return (
    <g className="uml-class">

      {/* Class container */}

      <rect
        x={x}
        y={y}
        width={width}
        height={totalHeight}
        rx="6"
        fill="#121212"
        stroke="#ffcc00"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />


      {/* Class header */}

      <rect
        x={x}
        y={y}
        width={width}
        height={headerHeight}
        rx="6"
        fill="#ffcc00"
        fillOpacity="0.06"
      />

      <text
        x={x + width / 2}
        y={y + 28}
        fill="#ffcc00"
        fontSize="18"
        fontWeight="600"
        textAnchor="middle"
      >
        {name}
      </text>


      {/* Attributes separator */}

      <line
        x1={x}
        y1={y + headerHeight}
        x2={x + width}
        y2={y + headerHeight}
        stroke="#ffcc00"
        strokeOpacity="0.35"
      />


      {/* Class attributes */}

      {attributes.map((attribute, index) => (
        <text
          key={attribute}
          x={x + 18}
          y={
            y +
            headerHeight +
            25 +
            index * rowHeight
          }
          fill="#cccccc"
          fontSize="13"
          fontFamily="monospace"
        >
          {attribute}
        </text>
      ))}


      {/* Methods separator */}

      <line
        x1={x}
        y1={y + headerHeight + attributesHeight}
        x2={x + width}
        y2={y + headerHeight + attributesHeight}
        stroke="#ffcc00"
        strokeOpacity="0.35"
      />


      {/* Class methods */}

      {methods.map((method, index) => (
        <text
          key={method}
          x={x + 18}
          y={
            y +
            headerHeight +
            attributesHeight +
            25 +
            index * rowHeight
          }
          fill="#dddddd"
          fontSize="13"
          fontFamily="monospace"
        >
          {method}
        </text>
      ))}

    </g>
  );
}


function UMLDiagram() {

  return (
    <div className="uml-diagram">

      <svg
        className="architecture-diagram-svg"
        viewBox="0 0 1000 660"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Proposed banking management system UML class diagram"
      >

        {/* ========================================
            INHERITANCE CONNECTIONS
        ======================================== */}

        <g
          fill="none"
          stroke="#ffcc00"
          strokeWidth="1.5"
        >

          {/* Savings Account inheritance */}

          <path d="M250 410 V350 H500 V325" />

          {/* Checking Account inheritance */}

          <path d="M750 410 V350 H500 V325" />

          {/* UML generalization arrow */}

          <path
            d="M500 305 L488 325 L512 325 Z"
            fill="#090909"
          />

        </g>


        {/* ========================================
            BASE ACCOUNT CLASS
        ======================================== */}

        <UMLClass
          x={325}
          y={20}
          width={350}
          name="Account"
          attributes={[
            '- accountNumber: string',
            '- accountHolder: string',
            '- balance: int64_t',
          ]}
          methods={[
            '+ deposit(amount): bool',
            '+ withdraw(amount): bool',
            '+ getBalance(): int64_t',
            '+ getAccountNumber(): string',
            '+ virtual ~Account()',
          ]}
        />


        {/* ========================================
            SAVINGS ACCOUNT CLASS
        ======================================== */}

        <UMLClass
          x={75}
          y={410}
          width={350}
          name="SavingsAccount"
          attributes={[
            '- interestRate: double',
          ]}
          methods={[
            '+ calculateInterest(): int64_t',
            '+ applyInterest(): void',
          ]}
        />


        {/* ========================================
            CHECKING ACCOUNT CLASS
        ======================================== */}

        <UMLClass
          x={575}
          y={410}
          width={350}
          name="CheckingAccount"
          attributes={[
            '- overdraftLimit: int64_t',
          ]}
          methods={[
            '+ withdraw(amount): bool',
            '+ getOverdraftLimit(): int64_t',
          ]}
        />


        {/* Relationship label */}

        <text
          x="500"
          y="385"
          fill="#999999"
          fontSize="12"
          letterSpacing="2"
          textAnchor="middle"
        >
          INHERITANCE
        </text>


        {/* UML visibility legend */}

        <text
          x="500"
          y="635"
          fill="#888888"
          fontSize="13"
          textAnchor="middle"
        >
          + Public Member     − Private Member
        </text>

      </svg>

    </div>
  );
}

export default UMLDiagram;

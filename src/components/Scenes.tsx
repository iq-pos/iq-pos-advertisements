// Drawings for the "In use" section. Light comes from the top left.

const SKIN = '#c98a5e';
const SKIN_DARK = '#a86c44';
const HAIR = '#1e1b2e';

interface SceneProps {
  title: string;
}

export function CounterScene({ title }: SceneProps) {
  return (
    <svg viewBox="0 -100 720 660" role="img" aria-label={title} className="block size-full" preserveAspectRatio="xMidYMax slice">
      <rect y="-100" width="720" height="660" fill="#d1fae5" />
      {/* Awning */}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${i * 60}-100h60V-22a30 30 0 0 1-60 0Z`} fill={i % 2 ? '#fff' : '#059669'} />
      ))}
      {/* Menu board */}
      <path d="M560 8v40M660 8v40" stroke="#0f172a" strokeWidth="4" />
      <rect x="532" y="46" width="156" height="190" rx="12" fill="#0f172a" />
      <rect x="554" y="66" width="72" height="12" rx="6" fill="#2edb2a" />
      {[100, 128, 156, 184, 212].map((y, i) => (
        <g key={y}>
          <rect x="554" y={y - 5} width={[74, 60, 82, 54, 68][i]} height="8" rx="4" fill="#cbd5e1" />
          <rect x="646" y={y - 5} width="22" height="8" rx="4" fill="#f59e0b" />
        </g>
      ))}

      {/* Shelves of fruit and bottles */}
      <g>
        <rect x="40" y="226" width="236" height="12" rx="4" fill="#047857" />
        <rect x="40" y="332" width="236" height="12" rx="4" fill="#047857" />
        {[64, 104, 144].map((x) => (
          <g key={x}>
            <circle cx={x} cy="207" r="19" fill="#f59e0b" />
            <circle cx={x - 6} cy="200" r="5" fill="#fcd34d" />
            <path d="M0 0q7-10 15-6-5 9-15 6Z" transform={`translate(${x} 190)`} fill="#15803d" />
          </g>
        ))}
        {[196, 232].map((x, i) => (
          <g key={x}>
            <rect x={x} y="166" width="26" height="60" rx="7" fill={i ? '#f472b6' : '#8b5cf6'} />
            <rect x={x + 7} y="152" width="12" height="16" rx="3" fill="#0f172a" />
            <rect x={x + 4} y="188" width="18" height="18" rx="2" fill="#fff" opacity=".85" />
          </g>
        ))}
        {[62, 98, 134, 170, 206, 242].map((x, i) => (
          <circle key={x} cx={x} cy="315" r="17" fill={['#facc15', '#84cc16', '#facc15', '#ef4444', '#ef4444', '#84cc16'][i]} />
        ))}
      </g>

      {/* Cashier */}
      <g>
        <path d="M392 452c0-104 16-148 84-148s86 44 86 148Z" fill="#2edb2a" />
        <path d="M476 304c-66 0-84 44-84 148h40c0-90 8-130 44-148Z" fill="#86efac" />
        <path d="M440 330h72v122h-72z" fill="#0f172a" />
        <path d="M446 330V306M506 330V306" stroke="#0f172a" strokeWidth="9" />
        <path d="M458 268h36v34c0 24-36 24-36 0Z" fill={SKIN_DARK} />
        <ellipse cx="476" cy="236" rx="41" ry="47" fill={SKIN} />
        <path d="M432 236c-8-62 28-72 52-68 30 0 44 24 36 68-6-22-14-32-26-36-20 10-44 8-54 6-4 8-6 18-8 30Z" fill={HAIR} />
        <path d="M428 200c6-34 34-44 54-42 24 2 38 14 42 38-30-10-62-10-96 4Z" fill="#059669" />
        <circle cx="461" cy="238" r="4" fill={HAIR} />
        <circle cx="491" cy="238" r="4" fill={HAIR} />
        <path d="M463 256q13 12 26 0" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M404 366c-30 24-48 44-70 60" fill="none" stroke={SKIN} strokeWidth="24" strokeLinecap="round" />
        <path d="M548 366c14 26 12 46-6 72" fill="none" stroke={SKIN_DARK} strokeWidth="24" strokeLinecap="round" />
      </g>

      {/* Counter */}
      <rect y="446" width="720" height="26" fill="#fff" />
      <rect y="472" width="720" height="88" fill="#0f172a" />
      <path d="M0 472h720v10H0z" fill="#000" opacity=".25" />
      <path d="M0 536h720v6H0z" fill="#2edb2a" />

      {/* Terminal, seen from the customer's side at an angle */}
      <g>
        <path d="M196 446h110l-10-22h-90Z" fill="#475569" />
        <path d="M236 430h30l6-60h-42Z" fill="#334155" />
        <path d="m152 276 184-14 10 142-184 14Z" fill="#0f172a" />
        <path d="m162 287 164-12 8 120-164 12Z" fill="#fff" />
        <path d="m162 287 164-12 1.5 22-164 12Z" fill="#2edb2a" />
        <path d="m172 320 92-7 5 74-92 7Z" fill="#ecfdf5" />
        <path d="m178 328 36-3 2 26-36 3Zm42-3 36-3 2 26-36 3Zm-40 34 36-3 2 26-36 3Zm42-3 36-3 2 26-36 3Z" fill="#10b981" />
        <path d="m276 312 46-3.5M277 326l46-3.5M278 340l30-2.5" stroke="#94a3b8" strokeWidth="5" />
        <path d="m281 372 45-3.5 1.5 18-45 3.5Z" fill="#059669" />
      </g>

      {/* Receipt printer */}
      <path d="M50 380h64l4 26H46Z" fill="#fff" stroke="#cbd5e1" strokeWidth="2" />
      <path d="M36 398h92a8 8 0 0 1 8 8v40H28v-40a8 8 0 0 1 8-8Z" fill="#334155" />
      <path d="M58 344h48v58H58z" fill="#fff" />
      <path d="M66 356h32M66 367h32M66 378h20" stroke="#94a3b8" strokeWidth="4" />
      <circle cx="120" cy="428" r="4" fill="#2edb2a" />

      {/* Juices ready to serve */}
      {[
        { x: 588, color: '#f59e0b' },
        { x: 640, color: '#f472b6' },
      ].map(({ x, color }) => (
        <g key={x}>
          <path d={`M${x + 26} 352l-8 34`} stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
          <path d={`M${x} 376h42l-5 70H${x + 5}Z`} fill="#fff" />
          <path d={`M${x + 1.5} 390h39l-4 56H${x + 5}Z`} fill={color} />
          <path d={`M${x + 8} 396l3 40`} stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        </g>
      ))}
    </svg>
  );
}

export function TableScene({ title }: SceneProps) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={title} className="block size-full" preserveAspectRatio="xMidYMax slice">
      <rect width="640" height="400" fill="#ede9fe" />
      <rect x="54" y="42" width="170" height="150" rx="12" fill="#fff" />
      <path d="M64 52h70v130H64zM144 52h70v130h-70z" fill="#a7f3d0" />
      <path d="M64 182c0-44 24-60 42-60 14-26 34-26 28-12v72ZM144 182v-50c22-26 52-14 70 18v32Z" fill="#34d399" />
      <path d="M470 0v66" stroke="#0f172a" strokeWidth="4" />
      <path d="M424 104c0-28 20-40 46-40s46 12 46 40Z" fill="#f59e0b" />
      <ellipse cx="470" cy="105" rx="46" ry="7" fill="#fde68a" />

      {/* Customer */}
      <path d="M252 330c0-86 20-122 78-122s80 36 80 122Z" fill="#8b5cf6" />
      <path d="M330 208c-54 0-78 36-78 122h36c0-70 8-106 42-122Z" fill="#a78bfa" />
      <path d="M314 176h32v30c0 20-32 20-32 0Z" fill={SKIN_DARK} />
      <path d="M286 150c-10-70 24-84 46-82 34 0 52 28 46 84-2 30 6 48 14 58-26 4-34-6-38-18l-46 2c-6 12-16 18-36 14 12-14 16-30 14-58Z" fill={HAIR} />
      <ellipse cx="332" cy="146" rx="34" ry="41" fill={SKIN} />
      <path d="M296 142c2-32 22-44 40-42 20 0 32 18 32 42-18-4-28-14-34-24-8 14-22 22-38 24Z" fill={HAIR} />
      <path d="M314 152q6 4 12 0M338 152q6 4 12 0" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M322 169q10 8 20 0" fill="none" stroke={HAIR} strokeWidth="3" strokeLinecap="round" />

      {/* Table */}
      <rect y="316" width="640" height="20" fill="#fff" />
      <rect y="336" width="640" height="64" fill="#5b21b6" />
      <path d="M0 336h640v8H0z" fill="#000" opacity=".2" />

      {/* Phone in hand */}
      <path d="M266 290c18 16 40 12 62-6" fill="none" stroke={SKIN} strokeWidth="22" strokeLinecap="round" />
      <path d="M396 290c-6 14-18 14-34 0" fill="none" stroke={SKIN_DARK} strokeWidth="22" strokeLinecap="round" />
      <rect x="316" y="206" width="60" height="104" rx="11" fill="#0f172a" />
      <rect x="321" y="212" width="50" height="92" rx="7" fill="#fff" />
      <rect x="321" y="212" width="50" height="16" rx="7" fill="#10b981" />
      <path d="M326 234h18v20h-18zM348 234h18v20h-18zM326 259h18v20h-18zM348 259h18v20h-18z" fill="#a7f3d0" />
      <rect x="326" y="286" width="40" height="12" rx="4" fill="#059669" />
      <path d="M322 292c6-6 14-4 16 4" fill="none" stroke={SKIN} strokeWidth="13" strokeLinecap="round" />

      {/* QR stand */}
      <path d="M500 316h92l-12-18h-68Z" fill="#0f172a" />
      <rect x="502" y="190" width="88" height="112" rx="10" fill="#fff" stroke="#0f172a" strokeWidth="5" />
      <g fill="#0f172a">
        <path d="M516 204h22v22h-22zM554 204h22v22h-22zM516 242h22v22h-22z" />
        <path d="M546 212h5v5h-5zM546 224h5v10h-5zM518 232h8v5h-8zM532 232h10v5h-10zM546 242h10v6h-10zM562 236h12v6h-12zM548 254h6v10h-6zM560 250h7v7h-7zM570 256h6v8h-6z" />
      </g>
      <path d="M521 209h12v12h-12zM559 209h12v12h-12zM521 247h12v12h-12z" fill="#fff" />
      <path d="M525 213h4v4h-4zM563 213h4v4h-4zM525 251h4v4h-4z" fill="#0f172a" />
      <rect x="516" y="274" width="60" height="16" rx="5" fill="#2edb2a" />

      {/* Glass */}
      <path d="M150 222l-10 34" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 246h52l-6 70h-40Z" fill="#fff" />
      <path d="M112 262h48l-4.5 54h-39Z" fill="#fb7185" />
      <path d="M121 270l3 36" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
    </svg>
  );
}

export function RetailScene({ title }: SceneProps) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label={title} className="block size-full" preserveAspectRatio="xMidYMax slice">
      <rect width="640" height="400" fill="#fef3c7" />
      {/* Shelves */}
      {[96, 186].map((y, row) => (
        <g key={y}>
          {Array.from({ length: 13 }, (_, i) => {
            const height = 34 + ((i * 7 + row * 5) % 4) * 8;
            return (
              <rect
                key={i}
                x={20 + i * 47}
                y={y - height}
                width="34"
                height={height}
                rx="5"
                fill={['#10b981', '#f59e0b', '#8b5cf6', '#fb7185', '#38bdf8'][(i + row * 2) % 5]}
              />
            );
          })}
          <rect y={y} width="640" height="10" fill="#b45309" />
        </g>
      ))}

      {/* Cashier */}
      <path d="M212 330c0-90 20-128 80-128s82 38 82 128Z" fill="#0f172a" />
      <path d="M292 202c-56 0-80 38-80 128h36c0-74 10-112 44-128Z" fill="#334155" />
      <path d="m272 204 20 26 20-26Z" fill="#fff" />
      <path d="M276 170h32v32c0 20-32 20-32 0Z" fill={SKIN_DARK} />
      <ellipse cx="292" cy="140" rx="36" ry="42" fill={SKIN} />
      <path d="M254 140c-6-46 18-62 42-60 28 0 40 22 34 60-4-18-10-26-16-28-20 6-36 4-46 0-6 6-12 16-14 28Z" fill={HAIR} />
      <circle cx="280" cy="143" r="3.5" fill={HAIR} />
      <circle cx="306" cy="143" r="3.5" fill={HAIR} />
      <path d="M279 159q14 9 27 0" fill="none" stroke={HAIR} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M278 154q14-7 30 0-14 4-30 0Z" fill={HAIR} />

      {/* Counter */}
      <rect y="316" width="640" height="20" fill="#fff" />
      <rect y="336" width="640" height="64" fill="#059669" />
      <path d="M0 336h640v8H0z" fill="#000" opacity=".18" />

      {/* Scanner beam, product and scanner */}
      <path d="m404 254 78-26v72Z" fill="#ef4444" opacity=".22" />
      <path d="M404 254l78 8" stroke="#ef4444" strokeWidth="3" />
      <path d="M362 262c18 14 24 16 30 20" fill="none" stroke={SKIN} strokeWidth="22" strokeLinecap="round" />
      <path d="M380 262h18l10 40h-20Z" fill="#1e293b" />
      <path d="M368 238h36a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-36a10 10 0 0 1-10-10v-10a10 10 0 0 1 10-10Z" fill="#334155" />
      <path d="M404 244h7v18h-7z" fill="#ef4444" />
      <rect x="482" y="216" width="68" height="100" rx="8" fill="#8b5cf6" />
      <path d="M482 224a8 8 0 0 1 8-8h10v100h-10a8 8 0 0 1-8-8Z" fill="#a78bfa" />
      <rect x="490" y="244" width="50" height="38" rx="3" fill="#fff" />
      <path d="M496 250v26M501 250v26M507 250v26M511 250v26M517 250v26M523 250v26M527 250v26M533 250v26" stroke="#0f172a" strokeWidth="2.5" />

      {/* Label printer */}
      <path d="M60 256h112a12 12 0 0 1 12 12v48H48v-48a12 12 0 0 1 12-12Z" fill="#334155" />
      <path d="M60 256h112a12 12 0 0 1 12 12v6H48v-6a12 12 0 0 1 12-12Z" fill="#475569" />
      <rect x="74" y="288" width="84" height="7" rx="3" fill="#0f172a" />
      <path d="M80 291h72v50H80z" fill="#fff" stroke="#e2e8f0" />
      <path d="M88 299v18M93 299v18M99 299v18M103 299v18M109 299v18M115 299v18M119 299v18M125 299v18M131 299v18M136 299v18M143 299v18" stroke="#0f172a" strokeWidth="2.5" />
      <path d="M88 326h34" stroke="#94a3b8" strokeWidth="5" />
      <circle cx="168" cy="291" r="4" fill="#2edb2a" />
    </svg>
  );
}

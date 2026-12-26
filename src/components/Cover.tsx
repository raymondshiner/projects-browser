// Small, self-contained vector prints. A shared view box keeps detail pages,
// list thumbnails, and the card grid on the same scale.
const seq = (n: number) => Array.from({ length: n }, (_, i) => i)
const ink = '#181b37'
function Spark({
  x,
  y,
  r = 10,
  color = '#fff9dd',
}: {
  x: number
  y: number
  r?: number
  color?: string
}) {
  return (
    <path
      transform={'translate(' + x + ' ' + y + ') scale(' + r / 10 + ')'}
      fill={color}
      d="M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11"
    />
  )
}
function Nib() {
  return (
    <>
      <path fill="#ffb67e" d="M0 0h600v260H0z" />
      <circle cx="338" cy="142" r="167" fill="#ffcb94" />
      <g stroke="#d96c41" strokeWidth="1" opacity=".45" transform="rotate(-14 300 130)">
        {seq(10).map((i) => (
          <path key={i} d={'M-80 ' + (i * 40 - 56) + 'h800'} />
        ))}
      </g>
      <g fill={ink}>
        <path d="M-50 205C40 81 238 13 205 101C188 150 30 219 69 133C98 69 231 89 245 164Q217 90 116 110C78 119 41 184 120 157C226 121 243 15 90 103Q23 142-50 249Z" />
        <path d="M-34 265C31 197 91 181 154 200C238 226 262 182 249 166C264 213 227 246 145 219C57 192 8 257-3 300Z" />
        <circle cx="223" cy="184" r="5" />
        <circle cx="193" cy="166" r="2.5" />
        <circle cx="216" cy="160" r="3.5" />
        <path d="M338 295C401 146 619 75 532 199C502 241 387 246 447 179C477 145 569 158 648 122L634 152C573 166 460 153 444 196C423 254 537 208 542 166C548 106 406 156 355 280Z" />
      </g>
      <g transform="translate(247 169) rotate(-37)">
        <path d="M120 -37Q183 -56 345 -23V24Q190 52 120 37Z" fill={ink} />
        <path d="M140 -30Q160 -41 332 -20L328 -9Q228 -26 144 -18Z" fill="#505477" />
        <path
          d="M0 0Q33 -14 64 -58L121 -34V35L64 58Q33 13 0 0Z"
          fill="#ffedbe"
          stroke={ink}
          strokeWidth="5"
        />
        <path d="M1 0H120V32L65 55Q36 18 1 0" fill="#ee8747" />
        <path d="M22 -8 67 -42 102 -29M22 8 67 42 102 29" stroke={ink} strokeWidth="3" fill="none" />
        <path d="M1 0H66" stroke={ink} strokeWidth="5" />
        <circle cx="66" r="10" fill={ink} />
        <rect
          x="108"
          y="-42"
          width="30"
          height="84"
          rx="6"
          fill="#f49b4e"
          stroke={ink}
          strokeWidth="5"
        />
        <path d="M114 -31H133 M114 -24H133" stroke="#fff2c8" strokeWidth="5" />
      </g>
      <Spark x={278} y={51} r={16} />
      <Spark x={303} y={29} r={7} />
      <Spark x={395} y={160} r={12} />
    </>
  )
}
function Valley() {
  return (
    <>
      <path fill="#0e5963" d="M0 0h600v260H0z" />
      <circle fill="#247771" cx="307" cy="160" r="207" />
      <circle fill="#5ab3a0" cx="307" cy="160" r="153" />
      <circle fill="#ffedac" cx="314" cy="118" r="85" />
      {seq(23).map((i) => (
        <Spark key={i} x={(i * 151) % 590} y={(i * 37) % 82} r={i % 4 === 0 ? 6 : 2} />
      ))}
      <path fill="#85c9a2" d="M0 149 186 75 267 146 385 115 468 65 605 115V260H0Z" />
      <path fill="#318f7d" d="M0 95 82 74 173 96 274 163 384 139 502 77 600 98V260H0Z" />
      <g fill="#155960">
        <path d="M213 174 286 149H358L401 201H181Z" />
        {[
          [-55, 100],
          [-22, 71],
          [0, 35],
          [28, 89],
          [49, 115],
        ].map(([dx, y], i) => (
          <g key={i} transform={'translate(' + (310 + dx) + ' ' + y + ')'}>
            <path d="M-9 129V52L-13 45L-7 41L0 0L7 41L13 45L9 52V129Z" />
            <path fill="#ffefaf" d="M-3 72V57Q0 49 3 57V72Z" />
          </g>
        ))}
      </g>
      <path fill="#164646" d="M0 110Q65 81 161 156T312 182Q377 174 435 139T600 107V260H0Z" />
      <path
        fill="#e4db93"
        d="M303 184C419 186 228 214 309 220S433 239 429 260H297Q368 240 278 229C211 218 405 189 303 184"
      />
      <path
        fill="#092f3b"
        d="M0 97Q65 144 127 159T278 260H0M600 81Q519 149 471 166T373 237Q450 244 484 260H600"
      />
      {seq(34).map((i) => {
        const side = i % 2 ? 1 : -1
        const x = side === 1 ? (i * 39) % 236 : 600 - ((i * 35) % 229)
        const h = 50 + Math.abs(x - 300) * 0.45 + (i % 3) * 22
        return (
          <path
            key={i}
            transform={'translate(' + x + ' ' + (224 + (i % 5) * 14) + ') scale(' + h / 145 + ')'}
            fill={i % 3 === 0 ? '#082635' : '#0b3740'}
            d="M0-145 -12-92 -5-95 -22-57 -10-62 -31-18 -16-21 -39 4H39L16-21 31-18 10-62 22-57 5-95 12-92Z"
          />
        )
      })}
      <Spark x={186} y={52} r={13} />
      <Spark x={440} y={74} r={8} />
    </>
  )
}
function Puzzle({ letters = false }: { letters?: boolean }) {
  const dark = letters ? '#1b494a' : '#292050'
  return (
    <>
      <rect width="600" height="260" fill={letters ? '#a7e9cb' : '#bcb1ff'} />
      <path
        d="M-25 46Q150 239 305 92T657 118M-36 136Q173 322 361 178T645 241"
        fill="none"
        stroke={letters ? '#63cfac' : '#a292f4'}
        strokeWidth="57"
      />
      <g transform="translate(143 38) rotate(-13 133 111)">
        <rect x="0" y="11" width="275" height="230" rx="9" fill={dark} />
        <rect width="270" height="225" rx="6" fill="#fffaf1" stroke={dark} strokeWidth="6" />
        {seq(30).map((i) => (
          <g key={i} transform={'translate(' + (i % 6) * 45 + ' ' + Math.floor(i / 6) * 45 + ')'}>
            <rect
              width="45"
              height="45"
              stroke={dark}
              strokeWidth="2.5"
              fill={!letters && [0, 4, 8, 13, 16, 21, 24, 28].includes(i) ? dark : 'none'}
            />
            {(letters || [6, 7, 10, 11, 17, 22, 25].includes(i)) && (
              <text x="22" y="33" fontSize="28" fontWeight="700" fill={dark} textAnchor="middle">
                {(letters ? 'SEARCHTLETTRUMNVILADQVWZORALTH' : '      CO  DE     R    E  A    ')[i]}
              </text>
            )}
            {!letters && [1, 3, 6, 9, 10, 12, 14, 20, 23].includes(i) && (
              <text x="5" y="12" fontSize="10" fill={dark}>
                {i}
              </text>
            )}
          </g>
        ))}
        {letters && <rect x="5" y="5" width="260" height="35" rx="17" fill="#fed03c" opacity=".55" />}
      </g>
      <g transform="translate(332 173) rotate(-51)" stroke={dark} strokeWidth="5" strokeLinejoin="round">
        <rect x="49" y="-21" width="206" height="42" rx="12" fill="#ff826a" />
        <path d="M0 0 51-21H200V21H51Z" fill="#ffce48" />
        <path d="M7 0H200V17H51Z" stroke="none" fill="#ff8c38" />
        <path d="M0 0 51-21V21Z" fill="#ffe2bb" />
        <path d="M0 0 19-7V7Z" fill={dark} />
        <path d="M200-21H222V21H200Z" fill="#faf4ff" />
      </g>
      <Spark x={79} y={94} r={18} />
      <Spark x={113} y={66} r={8} />
      <Spark x={508} y={180} r={12} />
    </>
  )
}
function Atlas() {
  return (
    <>
      <rect width="600" height="260" fill="#1b2450" />
      {seq(75).map((i) => (
        <Spark key={i} x={(i * 173) % 600} y={(i * 67) % 260} r={i % 9 === 0 ? 7 : 2} />
      ))}
      <g transform="translate(304 144) rotate(-22)">
        <ellipse rx="225" ry="71" stroke="#ff9255" fill="none" strokeWidth="14" />
        <circle r="108" fill="#586df1" />
        <path d="M-107 0H107M-93-53H93M-93 53H93M0-108V108" stroke="#acaaff" strokeWidth="3" />
        {[37, 79, 107].map((x) => (
          <ellipse key={x} rx={x} ry="108" fill="none" stroke="#acaaff" strokeWidth="3" />
        ))}
        <path d="M-225 0A225 71 0 0 0 225 0" stroke="#ffb564" fill="none" strokeWidth="15" />
        <circle cx="-188" cy="38" r="17" fill="#fff6ba" />
        <path d="M-21-34 38 0-21 34Z" fill="#fff9da" />
      </g>
      <circle cx="455" cy="49" r="15" fill="#ff8664" />
    </>
  )
}
function Quiz() {
  return (
    <>
      <rect width="600" height="260" fill="#ff9faf" />
      <path
        d="M-20 200 111 60 210 197 347 14 512 157 630 37"
        fill="none"
        stroke="#ff748f"
        strokeWidth="42"
      />
      <g transform="rotate(11 378 132)">
        <path d="M355 71H434A61 61 0 0 1 451 191L464 228 395 193H355Z" fill={ink} />
        <path
          d="M400 134 416 151 450 112"
          fill="none"
          stroke="#85ebcf"
          strokeWidth="16"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g transform="rotate(-9 260 120)">
        <path
          d="M200 30H306A83 83 0 0 1 306 196H235L160 230 172 191A83 83 0 0 1 200 30Z"
          fill="#ffea8f"
          stroke={ink}
          strokeWidth="6"
        />
        <path
          d="M221 86C221 48 294 48 294 86Q294 105 273 112T253 137"
          fill="none"
          stroke={ink}
          strokeWidth="21"
          strokeLinecap="round"
        />
        <circle cx="253" cy="165" r="12" fill={ink} />
      </g>
      <Spark x={68} y={141} r={14} />
      <Spark x={497} y={71} r={19} />
    </>
  )
}

function Dance() {
  return (
    <>
      <rect width="600" height="260" fill="#efd8d4" />
      <circle cx="307" cy="137" r="115" fill="#fff3de" />
      {seq(7).map((i) => (
        <path
          key={i}
          fill="none"
          stroke="#d78782"
          strokeWidth="1.5"
          d={'M-10 ' + (120 + i * 15) + 'Q120 ' + (-50 + i * 16) + ' 267 145T610 ' + (30 + i * 15)}
        />
      ))}
      <path
        fill="#812845"
        d="M0 277Q124 231 158 155T293 108Q420 185 600 61Q535 155 410 178T168 218Q109 266 0 277Z"
      />
      <path
        fill="#bf5564"
        d="M-25 227Q83 243 171 176T330 123Q415 158 510 98Q392 224 321 188T197 211Q70 305-25 227Z"
      />
      <path
        fill="#3c2138"
        d="M306 125Q345 69 416 39Q362 76 334 121L405 222Q349 188 317 150Q256 214 137 195Q234 185 282 118Q249 102 199 54Q251 92 310 96L332 67 341 77 317 109Z"
      />
      <circle cx="345" cy="63" r="17" fill="#3c2138" />
      <circle cx="358" cy="52" r="9" fill="#3c2138" />
    </>
  )
}

function Launcher() {
  return (
    <>
      <rect width="600" height="260" fill="#93cafc" />
      {seq(8).map((i) => (
        <circle
          key={i}
          cx="300"
          cy="130"
          r={115 + i * 24}
          stroke="#e2f6ff"
          strokeWidth="2"
          fill="none"
        />
      ))}
      <g transform="translate(302 130) rotate(-11)">
        {['#ffd890', '#f3eaff', '#554ce0', '#f8aaad'].map((fill, i) => (
          <g
            key={fill}
            transform={
              'translate(' + ((i % 2) * 105 - 100) + ' ' + (Math.floor(i / 2) * 105 - 100) + ')'
            }
          >
            <rect y="5" width="94" height="94" rx="21" fill={ink} />
            <rect width="94" height="94" rx="21" fill={fill} stroke={ink} strokeWidth="5" />
            {i === 0 ? (
              <circle cx="47" cy="47" r="21" fill={ink} />
            ) : i === 1 ? (
              <path d="m47 20 27 48H20Z" fill={ink} />
            ) : i === 2 ? (
              <Spark x={47} y={47} r={30} />
            ) : (
              <path d="M47 21 73 47 47 73 21 47Z" fill={ink} />
            )}
          </g>
        ))}
      </g>
      <Spark x={90} y={70} r={15} />
      <Spark x={510} y={154} r={20} />
    </>
  )
}
function Print({ slug }: { slug: string }) {
  const palettes = [
    ['#89c6ff', '#2064b3'],
    ['#ffc874', '#c05243'],
    ['#91dbc4', '#176962'],
    ['#dbb6ff', '#6e4b9d'],
    ['#ffa5a2', '#c24651'],
  ]
  const [bg, mid] = palettes[Array.from(slug).reduce((a, l) => a + l.charCodeAt(0), 0) % palettes.length]
  const isTools = ['montressor', 'moonkeys', 'app-factory-template'].includes(slug)
  return (
    <>
      <rect width="600" height="260" fill={bg} />
      {seq(9).map((i) => (
        <circle
          key={i}
          cx="300"
          cy="160"
          r={122 + i * 26}
          stroke={mid}
          strokeWidth="2"
          opacity=".42"
          fill="none"
        />
      ))}
      <g transform="rotate(-7 300 130)">
        {slug === 'moonkeys' ? (
          <>
            <rect x="115" y="50" width="370" height="166" fill={ink} rx="18" />
            {seq(32).map((i) => (
              <rect
                x={132 + (i % 8) * 43}
                y={63 + Math.floor(i / 8) * 37}
                key={i}
                width="35"
                height="31"
                rx="5"
                fill={i % 7 === 0 ? bg : '#fff4db'}
              />
            ))}
          </>
        ) : slug === 'momir-card-printer' ? (
          seq(3).map((i) => (
            <g key={i} transform={'rotate(' + (i - 1) * 30 + ' 300 210)'}>
              <rect
                x="238"
                y="36"
                width="133"
                height="186"
                rx="12"
                fill={i === 1 ? '#fff5d9' : mid}
                stroke={ink}
                strokeWidth="6"
              />
              <path d="M304 64 348 127 304 185 260 127Z" fill={ink} />
              <Spark x={304} y={124} r={28} />
            </g>
          ))
        ) : slug === 'al-bhed-translator' ? (
          <>
            <rect x="142" y="43" width="172" height="150" rx="30" fill={ink} />
            <rect
              x="277"
              y="69"
              width="170"
              height="150"
              rx="30"
              fill="#fff5db"
              stroke={ink}
              strokeWidth="6"
            />
            <text x="186" y="151" fontSize="96" fontWeight="700" fill={bg}>
              A
            </text>
            <text x="331" y="179" fontSize="100" fill={ink} fontFamily="serif">
              Y
            </text>
          </>
        ) : (
          <>
            <rect x="166" y="54" width="293" height="181" rx="14" fill={mid} />
            <rect
              x="150"
              y="34"
              width="293"
              height="181"
              rx="14"
              fill={isTools ? ink : '#fff5db'}
              stroke={ink}
              strokeWidth="6"
            />
            <path d="M150 69H443" stroke={isTools ? bg : ink} strokeWidth="4" />
            {seq(3).map((i) => (
              <circle key={i} cx={172 + i * 17} cy="52" r="5" fill={i === 1 ? mid : bg} />
            ))}
            {isTools ? (
              <path d="m190 105 39 33-39 33m53 0h58" fill="none" stroke={bg} strokeWidth="13" />
            ) : (
              <>
                <circle cx="231" cy="139" r="48" fill={bg} />
                <path d="M185 172 246 108 286 172Z" fill={mid} />
                <path d="M304 114H404M304 139H372M304 164H391" stroke={ink} strokeWidth="11" />
              </>
            )}
          </>
        )}
      </g>
      <Spark x={86} y={154} r={13} />
      <Spark x={488} y={61} r={18} />
    </>
  )
}
export function Cover({ slug }: { slug: string }) {
  return (
    <svg
      aria-hidden="true"
      className="illustration"
      viewBox="0 0 600 260"
      preserveAspectRatio="xMidYMid slice"
    >
      {slug === 'shiner-apps' ? (
        <Launcher />
      ) : slug === 'inkform' ? (
        <Nib />
      ) : slug === 'elvish' ? (
        <Valley />
      ) : slug === 'crossword' || slug === 'wordsearch' ? (
        <Puzzle letters={slug === 'wordsearch'} />
      ) : slug === 'atlas' ? (
        <Atlas />
      ) : slug === 'trivia' ? (
        <Quiz />
      ) : slug === 'annie' ? (
        <Dance />
      ) : (
        <Print slug={slug} />
      )}
    </svg>
  )
}

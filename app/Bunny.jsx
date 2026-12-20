export default function Bunny() {
  return (
    <svg
      viewBox="0 0 550 520"
      fill="#fffdf7"
      stroke="#663d42"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="fur" cx=".45" cy=".35" r=".65">
          <stop offset=".73" stopColor="#fffef9" />
          <stop offset="1" stopColor="#ffe7de" />
        </radialGradient>
        <radialGradient id="blush">
          <stop stopColor="#ff9da6" />
          <stop offset="1" stopColor="#ffa5ae" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="red" x2=".3" y2="1">
          <stop stopColor="#ff8aa3" />
          <stop offset="1" stopColor="#f44470" />
        </linearGradient>
      </defs>
      <ellipse
        cx="273"
        cy="468"
        rx="182"
        ry="22"
        fill="#d55c79"
        opacity=".19"
        stroke="none"
      />
      <g className="body" fill="url(#fur)">
        <circle cx="153" cy="406" r="41" />
        <path d="M170 429Q145 338 226 277L338 273Q420 346 390 433Q369 476 265 465Q192 466 170 429Z" />
        <g className="head">
          <g className="ear">
            <path d="M170 193C29 51 171 -43 231 148" />
            <path
              d="M182 165C110 72 170 38 209 151"
              fill="#ffb5bb"
              stroke="none"
            />
          </g>
          <path d="M266 147C259 -36 404 -19 334 163" />
          <path
            d="M286 140C288 24 359 26 315 146"
            stroke="none"
            fill="#ffb5bb"
          />
          <path d="M131 210C155 98 354 90 409 199C476 310 380 354 264 352C132 357 72 292 131 210Z" />
          <g stroke="none">
            {[181, 382].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="276" rx="49" ry="31" fill="url(#blush)" />
                <path
                  d={"M" + (x - 10) + " 273l-3 7m15 -7l-3 7m15 -7l-3 7"}
                  stroke="#fd8993"
                  strokeWidth="3"
                />
              </g>
            ))}
            {[213, 349].map((x) => (
              <g className="eye" key={x}>
                <ellipse cx={x} cy="245" rx="13" ry="17" fill="#492d32" />
                <circle cx={x - 4} cy="239" r="4" fill="white" />
              </g>
            ))}
          </g>
          <path
            d="M275 259Q281 256 287 259L281 264Z"
            fill="#663d42"
            strokeWidth="4"
          />
          <path
            d="M264 270Q271 282 281 268Q289 282 299 270"
            fill="none"
            strokeWidth="4.5"
          />
          <g
            fill="#ff8ba6"
            strokeWidth="5"
            transform="translate(165 158) rotate(-29)"
          >
            <path d="M0 0Q-61 -65 -56 -6Q-61 46 0 8Q55 50 53 -4Q60 -57 0 0Z" />
            <path d="M-25 -5L22 1" stroke="#c85673" />
            <rect x="-13" y="-14" width="27" height="28" rx="10" />
          </g>
        </g>
        <g className="hug">
          <path
            d="M281 454C258 444 169 392 181 337C190 293 249 290 281 328C322 280 386 307 382 354Q378 403 281 454Z"
            fill="url(#red)"
            stroke="#933749"
          />
          <path
            d="M203 342Q209 323 230 322"
            fill="none"
            stroke="#ffd5da"
            strokeWidth="10"
          />
          <path d="M178 347C208 327 252 369 227 390Q210 405 177 389M384 347C354 327 310 369 335 390Q352 405 385 389" />
        </g>
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(561 0) scale(-1 1)" : ""}>
            <ellipse
              cx="194"
              cy="431"
              rx="40"
              ry="49"
              transform="rotate(-32 194 431)"
            />
            <g fill="#ffbec5" stroke="none">
              <ellipse cx="194" cy="439" rx="17" ry="14" />
              <circle cx="175" cy="422" r="5" />
              <circle cx="187" cy="414" r="5" />
              <circle cx="201" cy="413" r="5" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
}

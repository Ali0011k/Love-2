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
          <g className="ear left">
            <path d="M170 193C-42 109 88 -19 231 148" />
            <path
              d="M178 163C54 97 124 55 209 151"
              fill="#ffb5bb"
              stroke="none"
            />
          </g>
          <g className="ear right">
            <path d="M266 147C313 -35 464 26 334 163" />
            <path
              d="M286 140C328 29 403 58 315 146"
              stroke="none"
              fill="#ffb5bb"
            />
          </g>
          <path d="M131 210C155 98 354 90 409 199C476 310 380 354 264 352C132 357 72 292 131 210Z" />
          <g stroke="none">
            {[181, 382].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="281" rx="53" ry="34" fill="url(#blush)" />
                <path
                  d={"M" + (x - 10) + " 279l-3 7m15 -7l-3 7m15 -7l-3 7"}
                  stroke="#fd8993"
                  strokeWidth="3"
                />
              </g>
            ))}
            {[213, 349].map((x) => (
              <g className="eye" key={x}>
                <path
                  d={`M${x - 19} 252q18 19 38 0`}
                  fill="none"
                  stroke="#493448"
                  strokeWidth="7"
                />
                <path
                  d={`M${x - 14} 231q12 -1 23 -10`}
                  transform={x === 349 ? "translate(698 0) scale(-1 1)" : undefined}
                  fill="none"
                  stroke="#795767"
                  strokeWidth="4"
                />
              </g>
            ))}
          </g>
          <path
            d="M275 269Q281 266 287 269L281 274Z"
            fill="#663d42"
            strokeWidth="4"
          />
          <path
            d="M269 289Q281 276 293 289"
            fill="none"
            strokeWidth="4.5"
          />
        </g>
        <g className="flower">
          <path d="M270 443Q303 363 400 336" stroke="#527c64" strokeWidth="10" fill="none" />
          <path d="M294 387Q252 383 241 342Q289 341 294 387Z" fill="#91bc89" stroke="#57785e" />
          <path d="M286 410Q312 357 358 379Q328 420 286 410Z" fill="#75a780" stroke="#57785e" />
          <g transform="translate(400 336) rotate(48)" stroke="#a34865" strokeWidth="5">
            <path d="M0 5Q-55 -41 0 -95Q55 -41 0 5Z" fill="#ff9aa8" />
            <path d="M0 5Q-54 -1 -48 -75Q-9 -63 0 5Z" fill="#ffb6bc" />
            <path d="M0 5Q-9 -57 48 -77Q57 -1 0 5Z" fill="url(#red)" />
            <path d="M32 -52Q23 -45 18 -34" fill="none" stroke="#ffccd1" />
          </g>
        </g>
        <g className="paws">
          <path d="M187 343C212 330 239 353 272 368C303 383 281 426 245 415Q206 404 186 389" />
          <path d="M381 359C360 351 335 379 301 386C264 397 277 438 314 432Q357 423 382 403" />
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

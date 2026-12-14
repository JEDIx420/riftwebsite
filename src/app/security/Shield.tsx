import styles from "./security.module.css";

// The shield and its translucent layers move together on hover.
export function Shield() {
  const tile =
    "M74 305 Q61 298 74 291 L284 190 Q300 183 316 190 L526 291 Q539 298 526 305 L316 407 Q300 414 284 407 Z";
  return (
    <svg
      className={styles.shield}
      aria-hidden="true"
      viewBox="0 0 600 454"
      fill="none"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id="glassEdge">
          <stop stopColor="#83b5ff" />
          <stop offset=".06" stopColor="#d7f6ff" />
          <stop offset=".45" stopColor="#71aaff" />
          <stop offset=".5" stopColor="#effaff" />
          <stop offset=".53" stopColor="#6797f0" />
          <stop offset=".95" stopColor="#b1eaff" />
          <stop offset="1" stopColor="#5897ed" />
        </linearGradient>
        <linearGradient id="pane" x1=".1" y1="0" x2=".8" y2=".9">
          <stop stopColor="#65b3ff" stopOpacity=".62" />
          <stop offset=".42" stopColor="#f4feff" stopOpacity=".94" />
          <stop offset=".6" stopColor="#e0f6ff" stopOpacity=".6" />
          <stop offset="1" stopColor="#70a5ff" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id="enamel" x1=".15" y1="0" x2=".8" y2="1">
          <stop stopColor="#83cdfa" />
          <stop offset=".34" stopColor="#438af9" />
          <stop offset=".63" stopColor="#155ce6" />
          <stop offset="1" stopColor="#103c94" />
        </linearGradient>
        <radialGradient id="cast">
          <stop stopColor="#1761cb" stopOpacity=".43" />
          <stop offset="1" stopColor="#3383ff" stopOpacity="0" />
        </radialGradient>
        <g id="layer">
          <path
            d="M67.5 298 V309 Q67.5 314 74 317 L284 419 Q300 426 316 419 L526 317 Q532.5 314 532.5 309 V298 L300 408 Z"
            fill="url(#glassEdge)"
            stroke="#5594dc"
            strokeOpacity=".58"
          />
          <path d={tile} fill="url(#pane)" stroke="white" strokeWidth="2" />
        </g>
        <path
          id="crest"
          d="M300 45 C334 72 378 87 410 91 V156 C410 225 374 273 300 306 C226 273 190 225 190 156 V91 C222 87 266 72 300 45Z"
        />
      </defs>

      <g stroke="#91b6e1" opacity=".58">
        <circle cx="300" cy="203" r="191" strokeDasharray="2 6" />
        <circle cx="300" cy="203" r="163" strokeOpacity=".62" />
        <path d="M0 265 300 120 600 265 M0 310 300 165 600 310 M300 12V447" strokeDasharray="4 6" />
      </g>
      <g stroke="#fff" strokeWidth="2" fill="#659def">
        <circle cx="109" cy="203" r="5" />
        <circle cx="454" cy="90" r="5" />
        <circle cx="152" cy="135" r="4" />
        <circle cx="491" cy="203" r="4" />
      </g>

      <ellipse cx="300" cy="334" rx="293" ry="119" fill="url(#cast)" />
      <use href="#layer" />
      <use href="#layer" transform="translate(0 -29)" />
      <use href="#layer" transform="translate(0 -58)" />
      <ellipse cx="300" cy="261" rx="165" ry="79" stroke="white" strokeWidth="1.5" />
      <ellipse cx="300" cy="290" rx="131" ry="45" fill="url(#cast)" />
      <g className={styles.crest}>
        <use
          href="#crest"
          transform="translate(0 8)"
          fill="#164cb8"
          stroke="#337bf6"
          strokeWidth="12"
        />
        <use href="#crest" fill="url(#glassEdge)" stroke="#fbfeff" strokeWidth="12" />
        <use href="#crest" fill="url(#enamel)" stroke="url(#glassEdge)" strokeWidth="8" />
        <path
          d="M300 51C269 75 222 91 194 95V156C194 222 232 271 300 301Z"
          fill="white"
          opacity=".12"
        />
        <path
          d="M300 67 C330 88 369 103 391 106 V156 Q391 240 300 284 Q209 240 209 156 V106 Q254 98 300 67Z"
          stroke="#d9f1ff"
          strokeWidth="1.25"
        />
        <path
          d="M261 165 289 193 345 137"
          stroke="#114bb4"
          strokeOpacity=".5"
          strokeWidth="18"
          strokeLinecap="round"
          transform="translate(0 5)"
        />
        <path d="M261 165 289 193 345 137" stroke="white" strokeWidth="18" strokeLinecap="round" />
      </g>
    </svg>
  );
}

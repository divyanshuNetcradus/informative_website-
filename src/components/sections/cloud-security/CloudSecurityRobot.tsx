export function CloudSecurityRobot() {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      focusable="false"
      viewBox="0 0 240 360"
    >
      <defs>
        <linearGradient id="robot-suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".65" stopColor="#e9eef2" />
          <stop offset="1" stopColor="#b9c5cf" />
        </linearGradient>
        <linearGradient id="robot-visor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#15202b" />
          <stop offset=".55" stopColor="#050a10" />
          <stop offset="1" stopColor="#26394a" />
        </linearGradient>
        <linearGradient id="robot-cyan" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#56f0ed" />
          <stop offset=".55" stopColor="#08b8c5" />
          <stop offset="1" stopColor="#078894" />
        </linearGradient>
        <linearGradient id="robot-shadow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#050a10" stopOpacity=".08" />
          <stop offset=".5" stopColor="#050a10" stopOpacity=".38" />
          <stop offset="1" stopColor="#050a10" stopOpacity=".08" />
        </linearGradient>
      </defs>

      <ellipse cx="122" cy="340" rx="66" ry="9" fill="url(#robot-shadow)" />

      <g data-walk-frame="0" style={{ opacity: 1, transition: "opacity 90ms linear" }}>
        <path d="M108 225c-9 20-10 42-9 65l-13 25c-4 7 0 14 8 15l19-2c12-19 18-42 23-63l6-36-14-12z" fill="url(#robot-suit)" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m88 313-8 13c-3 6 1 11 8 12l25-2 7-13-5-8z" fill="#e8edf1" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M139 226c3 15 13 27 25 36l18 13c7 5 7 13 2 18l-11 7c-5-1-11-4-16-9l-25-20c-12-10-17-25-17-42z" fill="url(#robot-suit)" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m171 289 12 4 12 13c4 5 2 12-4 14l-20-4-9-13z" fill="#e8edf1" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M96 155c-12 9-18 25-23 42l-7 11c-4 7 1 13 8 12l11-8 17-28 15-12z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m67 207-7 8c-3 5 0 10 5 11l9-7 4-10z" fill="#dce4e9" stroke="#9eabb6" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M155 153c13 7 20 21 24 36l8 13c4 7 0 13-7 13l-11-8-18-27-13-13z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m183 199 8 8c4 5 1 11-4 12l-9-7-4-10z" fill="#dce4e9" stroke="#9eabb6" strokeWidth="3" strokeLinejoin="round"/>
      </g>

      <g data-walk-frame="1" style={{ opacity: 0, transition: "opacity 90ms linear" }}>
        <path d="M111 225c-3 19-13 35-26 52l-13 16c-5 6-4 14 3 18l15 3c10-7 19-17 26-28l24-34-8-23z" fill="url(#robot-suit)" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m72 290-12 8c-6 4-6 11-1 15l22 10 10-8-1-12z" fill="#e8edf1" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M139 225c8 19 10 40 10 63l12 24c4 8 0 15-8 16l-19-2c-11-20-15-43-19-64l-4-35 15-11z" fill="url(#robot-suit)" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="m157 309 6 13c3 6-1 11-8 12l-24-2-7-13 5-8z" fill="#e8edf1" stroke="#9eabb6" strokeWidth="4" strokeLinejoin="round"/>
        <path d="M97 152c-12 8-17 23-20 39l-10 13c-5 7-2 13 5 14l12-7 21-24 13-13z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m67 200-8 7c-5 5-3 11 3 13l10-6 5-9z" fill="#dce4e9" stroke="#9eabb6" strokeWidth="3" strokeLinejoin="round"/>
        <path d="M155 153c13 9 19 25 23 43l7 12c4 7 0 13-7 12l-11-8-17-28-14-14z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="m184 205 7 9c3 5 0 10-5 11l-9-8-3-10z" fill="#dce4e9" stroke="#9eabb6" strokeWidth="3" strokeLinejoin="round"/>
      </g>

      <g data-robot-body>
        <path d="M164 131h34c8 0 14 6 14 14v68c0 8-6 14-14 14h-34z" fill="url(#robot-cyan)" stroke="#087e89" strokeWidth="4"/>
        <path d="M175 143h22v48h-22z" fill="#102b37" opacity=".78"/>
        <path d="M181 151h10v4h-10zm0 10h10v4h-10zm0 10h10v4h-10z" fill="#80f2ef"/>
        <path d="M94 145c7-8 17-12 30-12h25c13 0 24 8 28 20l8 45c3 17-7 32-24 36l-21 6c-17 5-37-4-43-21l-14-42c-4-12 0-24 11-32z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="5" strokeLinejoin="round"/>
        <path d="M106 161h45v42h-45z" fill="#d6dfe5" stroke="#a1adb8" strokeWidth="3" rx="5"/>
        <path d="M113 169h12v10h-12zm19 0h12v10h-12z" fill="#233545"/>
        <path d="M112 187h33v5h-33zm0 10h24v4h-24z" fill="#7b8995"/>
        <circle cx="158" cy="218" r="6" fill="#13b6c1"/>
        <path d="M87 178 98 174m-7 19 10-4m-3 18 10-3" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8"/>
        <path d="M103 126c0-9 7-16 16-16h25c9 0 16 7 16 16v14h-57z" fill="#cbd5dc" stroke="#9eabb6" strokeWidth="4"/>
        <path d="M130 24c-30 0-54 24-54 55v20c0 32 23 55 54 55s54-23 54-55V79c0-31-24-55-54-55z" fill="url(#robot-suit)" stroke="#a8b4bf" strokeWidth="6"/>
        <path d="M83 76c8-20 25-31 48-31 22 0 40 11 47 30l-4 22c-4 19-21 32-43 32-23 0-41-14-46-34z" fill="url(#robot-visor)" stroke="#8293a1" strokeWidth="5"/>
        <path d="M97 64c8-8 16-12 26-14" fill="none" stroke="#d9fbff" strokeOpacity=".78" strokeWidth="5" strokeLinecap="round"/>
        <path d="M144 56c10 2 19 8 24 17" fill="none" stroke="#25d3df" strokeOpacity=".75" strokeWidth="4" strokeLinecap="round"/>
        <path d="M74 80h12m88 0h11" stroke="#cbd5dc" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="128" cy="147" r="5" fill="#ffb562"/>
      </g>
    </svg>
  );
}

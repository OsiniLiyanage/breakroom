const svgAttrs = 'viewBox="0 0 128 128" role="img" aria-hidden="true" focusable="false"';

const art = {
  hammer: `<svg ${svgAttrs}>
    <defs>
      <linearGradient id="head" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f3f5f3"/><stop offset=".28" stop-color="#a9b2b5"/><stop offset=".55" stop-color="#69757b"/><stop offset=".78" stop-color="#455158"/><stop offset="1" stop-color="#303b41"/></linearGradient>
      <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#633519"/><stop offset=".22" stop-color="#b66b31"/><stop offset=".48" stop-color="#e09b52"/><stop offset=".7" stop-color="#b86d32"/><stop offset="1" stop-color="#613316"/></linearGradient>
      <linearGradient id="gripLight" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff0bd" stop-opacity=".65"/><stop offset="1" stop-color="#fff0bd" stop-opacity="0"/></linearGradient>
      <filter id="shadow" x="-30%" y="-20%" width="170%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#shadow)" stroke-linejoin="round">
      <path d="M53 59h22l5 53q.5 6-5 7l-17 2q-6 0-7-6L47 69q-1-8 6-10Z" fill="#3f2516" opacity=".5" transform="translate(3 2)"/>
      <path d="M53 56h22l5 55q.5 6-5 7l-17 2q-6 0-7-6L47 66q-1-8 6-10Z" fill="url(#wood)" stroke="#492918" stroke-width="3"/>
      <path d="m55 64 7 47" fill="none" stroke="url(#gripLight)" stroke-width="4" stroke-linecap="round"/>
      <path d="m72 66 4 42" fill="none" stroke="#6d391e" stroke-width="2" opacity=".65"/>
      <path d="M29 19q0-7 7-8l20-2q8-.5 9 7l2 20 20-2q6-.5 7 6l2 14q1 6-6 7l-56 5q-7 1-8-6l-2-14q-1-6 6-7l2-1Z" fill="#263137" stroke="#263137" stroke-width="3"/>
      <path d="M32 19q0-4 4-4l17-2q4-.5 5 4l2 22 25-2q3 0 3 4l1 11q.5 3-3 3l-50 5q-4 .5-4-3l-1-10q-.5-3 3-4l1-.2Z" fill="url(#head)" stroke="#546067" stroke-width="1.5"/>
      <path d="m35 19 19-2 2 21-18 2Z" fill="#fff" opacity=".3"/>
      <path d="m37 55 45-4" stroke="#e5eaeb" stroke-width="1.5" opacity=".55"/>
      <path d="M54 41h14v15H54z" fill="#252e33" opacity=".45"/>
    </g>
  </svg>`,
  fist: `<svg ${svgAttrs}>
    <defs>
      <linearGradient id="skin" x1=".12" y1="0" x2=".85" y2="1"><stop stop-color="#ffe2c1"/><stop offset=".34" stop-color="#e6ad83"/><stop offset=".72" stop-color="#c27c58"/><stop offset="1" stop-color="#8c523d"/></linearGradient>
      <linearGradient id="cuff" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#667b88"/><stop offset=".4" stop-color="#283a48"/><stop offset="1" stop-color="#17232d"/></linearGradient>
      <filter id="shadow" x="-25%" y="-20%" width="160%" height="160%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5"/><feOffset dy="4"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#shadow)" stroke="#744936" stroke-width="2.4" stroke-linejoin="round">
      <path d="M36 79 27 72q-7-5-11 2l-3 6q-2 5 3 10l14 14v15h57l1-17q7-9 9-19l8-18q2-7-4-9t-10 5l-8 14 2-31q0-7-6-8t-8 6l-3 30-1-37q0-7-7-7t-8 7l-1 37-1-26q0-7-7-7t-7 7Z" fill="url(#skin)"/>
      <path d="M37 45q-1-7 6-7t7 7m4-7q0-7 7-7t7 7m5 2q1-7 7-6t5 7" fill="none" stroke="#ffead6" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M39 60q5-5 11-1m5-3q6-5 12-1m5-2q6-4 11 0" fill="none" stroke="#a5674c" stroke-width="2" stroke-linecap="round"/>
      <path d="M30 76q7-11 16-7l17 8q6 3 3 9t-9 4L47 85q-5-2-8 4l-5 10" fill="#d39570"/>
      <path d="M31 99h56l-1 19H31Z" fill="url(#cuff)" stroke="#243440"/>
      <path d="M35 103h49" stroke="#b8c7cc" stroke-width="2" opacity=".65"/>
      <path d="M17 82q2-5 7-2l8 6" fill="none" stroke="#ffe5cd" stroke-width="2"/>
    </g>
  </svg>`,
  slice: `<svg ${svgAttrs}>
    <defs>
      <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".28" stop-color="#dbe5e8"/><stop offset=".53" stop-color="#879ba3"/><stop offset=".75" stop-color="#f4f7f7"/><stop offset="1" stop-color="#aab9be"/></linearGradient>
      <linearGradient id="handle" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#172e3d"/><stop offset=".3" stop-color="#3e6979"/><stop offset=".52" stop-color="#54879a"/><stop offset=".8" stop-color="#315667"/><stop offset="1" stop-color="#172e3d"/></linearGradient>
      <filter id="shadow" x="-20%" y="-25%" width="160%" height="170%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.4"/><feOffset dy="4"/><feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g transform="rotate(-13 64 64)" filter="url(#shadow)" stroke-linejoin="round">
      <path d="m26 72 69-51q10-7 24-7l-10 19-65 51q-9 7-18 2Z" fill="url(#blade)" stroke="#60737b" stroke-width="2.5"/>
      <path d="m38 75 68-51q5-4 10-5" fill="none" stroke="#fff" stroke-width="2.4" opacity=".9"/>
      <path d="m47 80 10 12-14 23q-3 5-8 2l-19-12q-5-3-2-8l12-22q4-6 10-2Z" fill="url(#handle)" stroke="#162c38" stroke-width="3"/>
      <path d="m30 83 16 10m-21-2 16 10m-21-3 13 8" fill="none" stroke="#94b5bd" stroke-width="2" opacity=".8"/>
      <path d="m48 79 11 11" stroke="#d9e2e5" stroke-width="3"/>
      <circle cx="37" cy="91" r="2" fill="#d8b273"/><circle cx="30" cy="102" r="2" fill="#d8b273"/>
    </g>
  </svg>`,
  bomb: `<svg ${svgAttrs}>
    <defs>
      <radialGradient id="shell" cx=".3" cy=".2" r=".85"><stop stop-color="#727d8b"/><stop offset=".22" stop-color="#414b59"/><stop offset=".68" stop-color="#242a35"/><stop offset="1" stop-color="#11151c"/></radialGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1f3ef"/><stop offset=".45" stop-color="#858d90"/><stop offset="1" stop-color="#394047"/></linearGradient>
      <filter id="shadow" x="-25%" y="-20%" width="160%" height="165%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dy="4"/><feComponentTransfer><feFuncA type="linear" slope=".32"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>
    <g filter="url(#shadow)" stroke-linejoin="round">
      <path d="M72 35q2-14 15-22l13 8q-10 10-11 22" fill="none" stroke="#715336" stroke-width="7" stroke-linecap="round"/>
      <path d="m95 17 5-8m-1 15 10-2m-16-8-1-9" stroke="#ffc85c" stroke-width="3" stroke-linecap="round"/>
      <path d="m49 34 8-10h18l9 10 11 4q10 4 12 16l-1 28q-2 24-24 31l-25 2q-25-5-29-26l-1-28q1-17 15-22Z" fill="url(#shell)" stroke="#151a21" stroke-width="3.5"/>
      <path d="M39 55q3-13 17-16" fill="none" stroke="#dce6ed" stroke-width="3" stroke-linecap="round" opacity=".58"/>
      <path d="M37 79q5 21 24 25" fill="none" stroke="#8794a5" stroke-width="2" opacity=".3"/>
      <path d="m47 34 8-9 8 7-7 9Z" fill="url(#metal)" stroke="#313940" stroke-width="2"/>
      <path d="m58 108 20-1" stroke="#76818d" stroke-width="2" opacity=".5"/>
    </g>
  </svg>`
};

export function toolSvg(id) {
  const key = Object.hasOwn(art, id) ? id : 'hammer';
  // Toolbar and pointer each render the SVG, so keep their paint/filter IDs unique.
  return art[key].replace(/(id="|url\(#)([\w-]+)/g, (_, prefix, name) => `${prefix}${key}-${name}`);
}

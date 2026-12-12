/** Looping motif: a hand signing morphs into a speech bubble of text. Pure SVG + CSS. */
export function SignToTextMotif({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 240"
      className={className}
      role="img"
      aria-label="Animation: a signing hand turns into a speech bubble of text"
    >
      <defs>
        <linearGradient id="motif-skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8c77e" />
          <stop offset="1" stopColor="#d9ac4c" />
        </linearGradient>
        <linearGradient id="motif-bubble" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#237c78" />
          <stop offset="1" stopColor="#0f3d3e" />
        </linearGradient>
      </defs>

      {/* Hand silhouette: palm, four fingers, thumb */}
      <g className="motif-hand">
        <g fill="url(#motif-skin)">
          <rect x="108" y="56" width="22" height="86" rx="11" className="motif-finger" />
          <rect x="134" y="38" width="22" height="104" rx="11" className="motif-finger" />
          <rect x="160" y="46" width="22" height="96" rx="11" className="motif-finger" />
          <rect x="186" y="70" width="20" height="72" rx="10" className="motif-finger" />
          <path d="M104 120c0-6 3-10 8-10h96c6 0 10 5 10 11v28c0 30-22 54-54 54s-56-22-56-54z" />
          <rect x="62" y="112" width="22" height="64" rx="11" transform="rotate(-38 73 144)" />
        </g>
      </g>

      {/* Sparks travelling from hand to bubble */}
      <g fill="#e8c77e">
        <circle className="motif-spark" cx="205" cy="92" r="5" />
        <circle className="motif-spark" cx="214" cy="112" r="3.5" />
        <circle className="motif-spark" cx="198" cy="76" r="3" />
      </g>

      {/* Speech bubble with text lines */}
      <g className="motif-bubble">
        <path
          d="M64 56h192a22 22 0 0 1 22 22v82a22 22 0 0 1-22 22H150l-38 32 6-32H64a22 22 0 0 1-22-22V78a22 22 0 0 1 22-22z"
          fill="url(#motif-bubble)"
        />
        <g stroke="#fffdf7" strokeWidth="9" strokeLinecap="round" fill="none">
          <path className="motif-line" pathLength="100" d="M72 94h130" />
          <path className="motif-line" pathLength="100" d="M72 118h160" />
          <path className="motif-line" pathLength="100" d="M72 142h92" stroke="#e8c77e" />
        </g>
      </g>
    </svg>
  );
}

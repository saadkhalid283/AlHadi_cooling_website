/**
 * Illustrated appliances for the "What needs fixing?" cards.
 *
 * Hand drawn flat illustrations in the site's own palette, replacing the
 * generic line icons. They are decorative (the card text names the appliance),
 * so every SVG is aria-hidden. Motion lives in globals.css (.art-*) and stops
 * under prefers-reduced-motion.
 *
 * <ArtDefs /> must be rendered once on the page: the gradients are shared by id.
 */

export function ArtDefs() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="pointer-events-none absolute h-0 w-0 overflow-hidden"
    >
      <defs>
        <linearGradient id="art-white" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e3ebf2" />
        </linearGradient>
        <linearGradient id="art-steel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#cfd9e2" />
          <stop offset=".35" stopColor="#f4f7fa" />
          <stop offset=".7" stopColor="#dfe7ee" />
          <stop offset="1" stopColor="#bccad6" />
        </linearGradient>
        <linearGradient id="art-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c5f93" />
          <stop offset="1" stopColor="#0c2e4a" />
        </linearGradient>
        <linearGradient id="art-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0f5" />
          <stop offset="1" stopColor="#3a9be0" />
        </linearGradient>
        <linearGradient id="art-air" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7cc3f2" />
          <stop offset="1" stopColor="#b9e0f8" />
        </linearGradient>
        <radialGradient id="art-shadow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#0c2e4a" stopOpacity=".28" />
          <stop offset="1" stopColor="#0c2e4a" stopOpacity="0" />
        </radialGradient>
        <clipPath id="art-wm-clip">
          <circle cx="75" cy="98" r="33" />
        </clipPath>
      </defs>
    </svg>
  );
}

type ArtProps = { className?: string };

export function AcArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 200 150"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="100" cy="140" rx="70" ry="6" fill="url(#art-shadow)" />
      <g className="art-float">
        <rect x="14" y="20" width="172" height="54" rx="14" fill="url(#art-white)" stroke="#c5d3df" strokeWidth="1.5" />
        <rect x="14" y="20" width="172" height="20" rx="14" fill="#fff" opacity=".7" />
        <rect x="28" y="30" width="144" height="5" rx="2.5" fill="#d3dfe9" />
        <path d="M28 58h144v4a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6z" fill="#b6c6d4" />
        <path d="M30 56h140l-4 11H34z" fill="#9fb3c4" opacity=".55" />
        <rect x="30" y="48" width="38" height="3" rx="1.5" fill="#c9d7e3" />
        <circle cx="158" cy="46" r="3.2" fill="#35c76b" />
        <circle cx="158" cy="46" r="6" fill="#35c76b" opacity=".18" />
        <rect x="128" y="44" width="20" height="4" rx="2" fill="#c9d7e3" />
      </g>
      <g fill="none" stroke="url(#art-air)" strokeWidth="5" strokeLinecap="round">
        <path className="art-air" d="M44 84c-9 12 9 18 0 32" />
        <path className="art-air" d="M80 86c-9 12 9 18 0 34" />
        <path className="art-air" d="M116 86c-9 12 9 18 0 34" />
        <path className="art-air" d="M152 84c-9 12 9 18 0 32" />
      </g>
      <g stroke="#5fb4ea" strokeWidth="2.4" strokeLinecap="round">
        <g className="art-spark" transform="translate(62 128)">
          <path d="M0-6v12M-5-3l10 6M5-3l-10 6" />
        </g>
        <g className="art-spark art-spark-b" transform="translate(140 126)">
          <path d="M0-5v10M-4-2.5l8 5M4-2.5l-8 5" />
        </g>
      </g>
    </svg>
  );
}

export function FridgeArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 140 168"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="70" cy="161" rx="46" ry="5.5" fill="url(#art-shadow)" />
      <g className="art-float">
        <rect x="32" y="8" width="76" height="146" rx="10" fill="url(#art-steel)" stroke="#aebdca" strokeWidth="1.5" />
        <path d="M32 58h76" stroke="#9fb0bf" strokeWidth="2" />
        <path d="M32 60h76" stroke="#fff" strokeWidth="1" opacity=".8" />
        <rect x="40" y="22" width="5" height="26" rx="2.5" fill="#7d93a7" />
        <rect x="40" y="22" width="2" height="26" rx="1" fill="#fff" opacity=".6" />
        <rect x="40" y="76" width="5" height="48" rx="2.5" fill="#7d93a7" />
        <rect x="40" y="76" width="2" height="48" rx="1" fill="#fff" opacity=".6" />
        <rect x="58" y="14" width="10" height="136" rx="5" fill="#fff" opacity=".22" />
        <rect x="88" y="14" width="3" height="136" rx="1.5" fill="#fff" opacity=".35" />
        <rect x="52" y="30" width="32" height="10" rx="3" fill="#0d2231" opacity=".88" />
        <circle cx="58" cy="35" r="1.6" fill="#7cc3f2" />
        <rect x="63" y="33.5" width="16" height="3" rx="1.5" fill="#7cc3f2" opacity=".75" />
        <rect x="40" y="154" width="10" height="6" rx="2" fill="#6f8397" />
        <rect x="90" y="154" width="10" height="6" rx="2" fill="#6f8397" />
      </g>
      <g stroke="#5fb4ea" strokeWidth="2.6" strokeLinecap="round">
        <g className="art-spark" transform="translate(18 44)">
          <path d="M0-8v16M-7-4l14 8M7-4l-14 8" />
        </g>
        <g className="art-spark art-spark-b" transform="translate(124 92)">
          <path d="M0-6v12M-5-3l10 6M5-3l-10 6" />
        </g>
        <g className="art-spark" transform="translate(122 30)">
          <path d="M0-4v8M-3.5-2l7 4M3.5-2l-7 4" />
        </g>
      </g>
    </svg>
  );
}

export function WasherArt({ className }: ArtProps) {
  return (
    <svg
      viewBox="0 0 150 168"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx="75" cy="161" rx="54" ry="5.5" fill="url(#art-shadow)" />
      <g className="art-float">
        <rect x="22" y="8" width="106" height="146" rx="13" fill="url(#art-white)" stroke="#c5d3df" strokeWidth="1.5" />
        <path d="M22 21a13 13 0 0 1 13-13h80a13 13 0 0 1 13 13v21H22z" fill="#fff" opacity=".85" />
        <path d="M22 42h106" stroke="#d3dfe9" strokeWidth="2" />
        <circle cx="42" cy="25" r="9" fill="#e3ebf2" stroke="#b8c8d6" strokeWidth="1.5" />
        <path d="M42 25l4-5" stroke="#08578f" strokeWidth="2.4" strokeLinecap="round" />
        <rect x="68" y="17" width="48" height="16" rx="4" fill="#0d2231" />
        <g fill="#7cc3f2">
          <rect x="73" y="23" width="14" height="4" rx="2" />
          <circle cx="96" cy="25" r="2" />
          <circle cx="103" cy="25" r="2" opacity=".5" />
          <circle cx="110" cy="25" r="2" opacity=".5" />
        </g>
        <circle cx="75" cy="98" r="40" fill="#cfdae5" stroke="#aebfce" strokeWidth="1.5" />
        <circle cx="75" cy="98" r="33" fill="url(#art-glass)" />
        <g clipPath="url(#art-wm-clip)">
          <path d="M40 100c10-7 20 7 30 0s20 7 30 0 20 7 30 0V140H40z" fill="url(#art-water)" opacity=".92" />
        </g>
        <g className="art-swirl">
          <circle cx="64" cy="92" r="3.2" fill="#fff" opacity=".7" />
          <circle cx="84" cy="107" r="2.4" fill="#fff" opacity=".6" />
          <circle cx="76" cy="118" r="2" fill="#fff" opacity=".5" />
        </g>
        <path d="M53 80a28 28 0 0 1 22-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        <rect x="30" y="148" width="14" height="7" rx="2.5" fill="#7d93a7" />
        <rect x="106" y="148" width="14" height="7" rx="2.5" fill="#7d93a7" />
      </g>
    </svg>
  );
}

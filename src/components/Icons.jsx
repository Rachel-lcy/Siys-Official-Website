// Simple line icons and small illustrations used on the homepage.

const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" };

export function IconUsers(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...base} {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14c2.4 0 4 1.5 4.6 4" />
    </svg>
  );
}

export function IconCap(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...base} {...props}>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c1.8 1.6 3.8 2.4 6 2.4s4.2-.8 6-2.4v-5" />
      <path d="M22 9v5" />
    </svg>
  );
}

export function IconHandshake(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...base} {...props}>
      <path d="M2 11l4-4 4 2 3-2 3 1 6 3" />
      <path d="M6 7l-4 4 6 6 2-1 2 2 2-1 1 1 5-5" />
      <path d="M9 13l2 2M11 11l3 3" />
    </svg>
  );
}

export function IconArrow(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...base} {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconSpark(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...base} {...props}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
    </svg>
  );
}

export function IconHeart(props) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" {...base} {...props}>
      <path d="M12 20s-7.5-4.6-9-9.5C2 7 4.3 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.8 1.3-1.7 2.8-2.8 4.8-2.8 2.9 0 5.2 2.5 4.2 6C19.5 15.4 12 20 12 20z" />
    </svg>
  );
}

// Dream it: a light bulb with sparks
export function ArtDream() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-full" aria-hidden="true">
      <circle cx="80" cy="50" r="38" fill="#ffffff" opacity="0.55" />
      <path d="M80 22c-15 0-26 11-26 25 0 9 5 15 10 20 3 3 4 6 4 10h24c0-4 1-7 4-10 5-5 10-11 10-20 0-14-11-25-26-25z" fill="#ffffff" stroke="#231212" strokeWidth="3" strokeLinejoin="round" />
      <path d="M70 84h20M72 92h16" stroke="#231212" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 60l6-12 6 12" fill="none" stroke="#5b2eff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 30l-8-6M130 30l8-6M26 56h-10M134 56h10M36 82l-7 6M124 82l7 6" stroke="#231212" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// Plan it: a route with stops
export function ArtPlan() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-full" aria-hidden="true">
      <path d="M18 88c22 0 22-30 46-30s22-30 46-30 18 6 32 6" fill="none" stroke="#231212" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
      <circle cx="18" cy="88" r="7" fill="#ffffff" stroke="#231212" strokeWidth="3" />
      <circle cx="64" cy="58" r="7" fill="#ffffff" stroke="#231212" strokeWidth="3" />
      <circle cx="110" cy="28" r="7" fill="#ffffff" stroke="#231212" strokeWidth="3" />
      <path d="M142 14c-7 0-12 5-12 11 0 8 12 19 12 19s12-11 12-19c0-6-5-11-12-11z" fill="#5b2eff" stroke="#231212" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="142" cy="25" r="3.5" fill="#ffffff" />
    </svg>
  );
}

// Build it: a stacked tower, a nod to the Tower Challenge
export function ArtBuild() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-full" aria-hidden="true">
      <rect x="44" y="78" width="72" height="20" rx="4" fill="#ffffff" stroke="#231212" strokeWidth="3" />
      <rect x="54" y="56" width="52" height="20" rx="4" fill="#ffffff" stroke="#231212" strokeWidth="3" />
      <rect x="64" y="34" width="32" height="20" rx="4" fill="#5b2eff" stroke="#231212" strokeWidth="3" />
      <path d="M80 12v20" stroke="#231212" strokeWidth="3" strokeLinecap="round" />
      <path d="M80 12l16 6-16 6" fill="#ffffff" stroke="#231212" strokeWidth="3" strokeLinejoin="round" />
      <path d="M24 98h112" stroke="#231212" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

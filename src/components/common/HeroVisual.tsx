export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div aria-hidden="true" className="absolute -inset-4 rounded-full bg-brand-cyan/10 blur-3xl" />
      <div className="relative overflow-hidden border border-white/10 bg-[#0d1520]/80 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm sm:p-6">
        <div aria-hidden="true" className="grid-overlay absolute inset-0 opacity-40" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-cyan/60 to-transparent" />
        <svg viewBox="0 0 720 520" className="relative z-10 h-auto w-full" role="img" aria-label="Abstract illustration of connected software, AI, and embedded systems">
          <defs>
            <linearGradient id="panelG" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#1a2636" />
              <stop offset="100%" stopColor="#111a27" />
            </linearGradient>
            <linearGradient id="cyanG" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#35B9C7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00D9EE" stopOpacity="0.5" />
            </linearGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* connection lines */}
          <g stroke="#6b8299" strokeWidth="1.2" fill="none" opacity="0.7">
            <path d="M210 150 L360 120 L520 170" />
            <path d="M360 120 L360 250" />
            <path d="M210 150 L170 300 L320 350" />
            <path d="M520 170 L560 320 L400 360" />
            <path d="M320 350 L360 250 L400 360" />
            <path d="M170 300 L90 390" />
            <path d="M560 320 L630 400" />
          </g>
          {/* active signal lines */}
          <g stroke="url(#cyanG)" strokeWidth="1.8" fill="none" filter="url(#softGlow)" style={{ animation: 'pulse-line 4s ease-in-out infinite' }}>
            <path d="M210 150 L360 120 L360 250" />
            <path d="M360 250 L400 360 L560 320" />
          </g>

          {/* nodes */}
          <g>
            <circle cx="360" cy="120" r="7" fill="#35B9C7" />
            <circle cx="210" cy="150" r="5" fill="#8EDCE5" />
            <circle cx="520" cy="170" r="5" fill="#8EDCE5" />
            <circle cx="360" cy="250" r="9" fill="#00D9EE" />
            <circle cx="170" cy="300" r="5" fill="#8EDCE5" />
            <circle cx="560" cy="320" r="5" fill="#8EDCE5" />
            <circle cx="320" cy="350" r="5" fill="#8EDCE5" />
            <circle cx="400" cy="360" r="5" fill="#8EDCE5" />
            <circle cx="90" cy="390" r="4" fill="#6b8299" />
            <circle cx="630" cy="400" r="4" fill="#6b8299" />
          </g>
          <g fill="none" stroke="#35B9C7" strokeWidth="1" opacity="0.5">
            <circle cx="360" cy="250" r="18" />
            <circle cx="360" cy="120" r="14" />
          </g>

          {/* top panel - software */}
          <g style={{ animation: 'float-slow 7s ease-in-out infinite' }}>
            <rect x="430" y="28" width="240" height="118" rx="6" fill="url(#panelG)" stroke="#3a4d63" />
            <rect x="430" y="28" width="240" height="28" rx="6" fill="#1b2738" />
            <text x="448" y="47" fontFamily="Arial, sans-serif" fontSize="10" fill="#8EDCE5" letterSpacing="1.5">SOFTWARE LAYER</text>
            <rect x="448" y="72" width="90" height="6" rx="3" fill="#38506a" />
            <rect x="448" y="86" width="140" height="6" rx="3" fill="#2a3a4f" />
            <rect x="448" y="100" width="120" height="6" rx="3" fill="#2a3a4f" />
            <rect x="448" y="118" width="54" height="18" rx="4" fill="rgba(53,185,199,0.15)" stroke="#35B9C7" />
            <text x="458" y="131" fontFamily="Arial, sans-serif" fontSize="9" fill="#8EDCE5">API</text>
            <rect x="510" y="118" width="64" height="18" rx="4" fill="#162131" stroke="#3a4d63" />
            <text x="520" y="131" fontFamily="Arial, sans-serif" fontSize="9" fill="#9fb0c3">UI</text>
          </g>

          {/* left panel - embedded */}
          <g style={{ animation: 'float-slow 8s ease-in-out infinite', animationDelay: '1s' }}>
            <rect x="40" y="170" width="210" height="130" rx="6" fill="url(#panelG)" stroke="#3a4d63" />
            <text x="58" y="198" fontFamily="Arial, sans-serif" fontSize="10" fill="#8EDCE5" letterSpacing="1.5">EMBEDDED SYSTEM</text>
            <rect x="58" y="215" width="174" height="58" rx="4" fill="#0f1722" stroke="#2f4157" />
            <circle cx="90" cy="244" r="14" fill="none" stroke="#35B9C7" strokeWidth="1.5" />
            <circle cx="90" cy="244" r="4" fill="#35B9C7" />
            <rect x="120" y="232" width="8" height="24" rx="1" fill="#7b8ea3" />
            <rect x="134" y="232" width="8" height="24" rx="1" fill="#7b8ea3" />
            <rect x="148" y="232" width="8" height="24" rx="1" fill="#7b8ea3" />
            <path d="M104 244 L120 244 M156 244 L196 244" stroke="#5f7690" strokeWidth="1.5" />
            <text x="58" y="292" fontFamily="Arial, sans-serif" fontSize="9" fill="#9fb0c3">Sensors • MCU • Control</text>
          </g>

          {/* right panel - AI */}
          <g style={{ animation: 'float-slow 7.5s ease-in-out infinite', animationDelay: '0.5s' }}>
            <rect x="470" y="300" width="210" height="132" rx="6" fill="url(#panelG)" stroke="#3a4d63" />
            <text x="488" y="328" fontFamily="Arial, sans-serif" fontSize="10" fill="#8EDCE5" letterSpacing="1.5">AI / DATA</text>
            <polyline points="488,390 520,365 552,378 584,345 616,358 648,330" fill="none" stroke="#35B9C7" strokeWidth="2" />
            <g fill="#35B9C7">
              <circle cx="488" cy="390" r="3" /><circle cx="520" cy="365" r="3" /><circle cx="552" cy="378" r="3" />
              <circle cx="584" cy="345" r="3" /><circle cx="616" cy="358" r="3" /><circle cx="648" cy="330" r="3" />
            </g>
            <line x1="488" y1="405" x2="648" y2="405" stroke="#2f4157" />
            <text x="488" y="424" fontFamily="Arial, sans-serif" fontSize="9" fill="#9fb0c3">Model insights &amp; signals</text>
          </g>

          {/* bottom label plate */}
          <g>
            <rect x="250" y="430" width="220" height="56" rx="6" fill="rgba(18,27,41,0.9)" stroke="#3a4d63" />
            <circle cx="278" cy="458" r="6" fill="#00D9EE" />
            <circle cx="278" cy="458" r="12" fill="none" stroke="#35B9C7" strokeWidth="1" opacity="0.6" />
            <text x="300" y="453" fontFamily="Arial, sans-serif" fontSize="11" fill="#eef4fb" fontWeight="700">Integrated solution</text>
            <text x="300" y="471" fontFamily="Arial, sans-serif" fontSize="9" fill="#9fb0c3">From concept to working system</text>
          </g>
        </svg>
      </div>
    </div>
  )
}

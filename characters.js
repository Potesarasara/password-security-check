// 全5キャラクターのカスタムSVGイラスト
function getCharacterSvg(level) {
  switch (level) {
    case 1:
      return `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="lv1Bg" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#d1fae5"/>
              <stop offset="100%" stop-color="#a7f3d0"/>
            </linearGradient>
            <linearGradient id="lv1Shield" x1="50" y1="35" x2="130" y2="145" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#10b981"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="url(#lv1Bg)"/>
          <circle cx="90" cy="90" r="70" stroke="#10b981" stroke-width="2" stroke-dasharray="6 6" opacity="0.45"/>
          <!-- Guardian body/cape -->
          <path d="M52 142C52 115 68 102 90 102C112 102 128 115 128 142Z" fill="#065f46"/>
          <!-- Head / Helmet -->
          <circle cx="90" cy="64" r="24" fill="#fef3c7" stroke="#047857" stroke-width="3"/>
          <path d="M64 60C64 43 75 34 90 34C105 34 116 43 116 60L108 55H72L64 60Z" fill="#059669"/>
          <!-- Visor eyes -->
          <rect x="74" y="59" width="32" height="10" rx="5" fill="#064e3b"/>
          <circle cx="82" cy="64" r="2.5" fill="#6ee7b7"/>
          <circle cx="98" cy="64" r="2.5" fill="#6ee7b7"/>
          <!-- Big Digital Shield -->
          <path d="M90 76L126 90V116C126 135 109 148 90 155C71 148 54 135 54 116V90L90 76Z" fill="url(#lv1Shield)" stroke="#ecfdf5" stroke-width="3"/>
          <path d="M90 84L118 95V115C118 129 105 140 90 146C75 140 62 129 62 115V95L90 84Z" fill="#059669" opacity="0.5"/>
          <!-- Checkmark -->
          <path d="M77 114L86 123L105 103" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Sparkles -->
          <path d="M35 48L38 56L46 59L38 62L35 70L32 62L24 59L32 56L35 48Z" fill="#10b981"/>
          <path d="M145 42L147 48L153 50L147 52L145 58L143 52L137 50L143 48L145 42Z" fill="#059669"/>
        </svg>
      `;
    case 2:
      return `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="lv2Bg" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#e0f2fe"/>
              <stop offset="100%" stop-color="#bae6fd"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="url(#lv2Bg)"/>
          <!-- Suit / Jacket -->
          <path d="M48 148C50 116 67 104 90 104C113 104 130 116 132 148Z" fill="#0369a1"/>
          <path d="M81 104L90 128L99 104H81Z" fill="#ffffff"/>
          <path d="M87 108L90 128L93 108H87Z" fill="#0284c7"/>
          <!-- Head -->
          <circle cx="90" cy="70" r="28" fill="#fde68a"/>
          <!-- Stylish Hair -->
          <path d="M60 66C60 44 74 34 92 34C108 34 121 44 120 64C112 54 98 51 83 54C73 56 66 60 60 66Z" fill="#0f172a"/>
          <!-- Cool Glasses -->
          <rect x="67" y="64" width="19" height="12" rx="3" fill="#ffffff" fill-opacity="0.7" stroke="#0f172a" stroke-width="2.5"/>
          <rect x="94" y="64" width="19" height="12" rx="3" fill="#ffffff" fill-opacity="0.7" stroke="#0f172a" stroke-width="2.5"/>
          <line x1="86" y1="69" x2="94" y2="69" stroke="#0f172a" stroke-width="2.5"/>
          <circle cx="77" cy="70" r="2.3" fill="#0f172a"/>
          <circle cx="104" cy="70" r="2.3" fill="#0f172a"/>
          <!-- Smirk -->
          <path d="M83 84C87 87 94 86 98 83" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Sweat drop / tiny gap alert -->
          <path d="M134 50C134 50 142 61 142 67C142 71.4 138.4 75 134 75C129.6 75 126 71.4 126 67C126 61 134 50 134 50Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
          <!-- Mini shield with tiny crack -->
          <path d="M128 106L146 113V126C146 135 138 142 128 146C118 142 110 135 110 126V113L128 106Z" fill="#0ea5e9" stroke="#ffffff" stroke-width="2.5"/>
          <path d="M128 116L124 124L131 127L127 136" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    case 3:
      return `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="lv3Bg" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#fef3c7"/>
              <stop offset="100%" stop-color="#fde68a"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="url(#lv3Bg)"/>
          <!-- Wobbling balance beam -->
          <polygon points="90,126 78,150 102,150" fill="#b45309"/>
          <g transform="rotate(-10 90 124)">
            <rect x="34" y="119" width="112" height="8" rx="4" fill="#d97706"/>
            <!-- Safe icon on left -->
            <circle cx="46" cy="108" r="9" fill="#10b981"/>
            <path d="M42 108L45 111L50 105" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
            <!-- Risk icon on right -->
            <circle cx="134" cy="108" r="9" fill="#ef4444"/>
            <path d="M134 103V109M134 112V113" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <!-- Balancing traveler -->
          <circle cx="90" cy="58" r="19" fill="#fed7aa" stroke="#92400e" stroke-width="2.5"/>
          <!-- Hat -->
          <path d="M68 53H112L104 37H76L68 53Z" fill="#b45309"/>
          <rect x="63" y="51" width="54" height="5" rx="2.5" fill="#78350f"/>
          <!-- Worried eyes -->
          <circle cx="83" cy="60" r="2.5" fill="#451a03"/>
          <circle cx="97" cy="60" r="2.5" fill="#451a03"/>
          <path d="M84 68C87 66 93 66 96 68" stroke="#451a03" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Body & outstretched arms -->
          <path d="M77 78H103L106 112H74L77 78Z" fill="#f59e0b"/>
          <path d="M77 84L50 74" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
          <path d="M103 84L130 92" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
          <!-- Motion wobble lines -->
          <path d="M36 62C33 68 33 74 36 80" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M144 74C147 80 147 86 144 92" stroke="#d97706" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `;
    case 4:
      return `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="lv4Bg" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffedd5"/>
              <stop offset="100%" stop-color="#fed7aa"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="url(#lv4Bg)"/>
          <!-- Cushion / Lazy beanbag -->
          <ellipse cx="90" cy="130" rx="54" ry="22" fill="#fb923c"/>
          <!-- Lounging character -->
          <circle cx="72" cy="84" r="22" fill="#fed7aa" stroke="#9a3412" stroke-width="2.5"/>
          <path d="M62 83H70M76 83H84" stroke="#7c2d12" stroke-width="2.5" stroke-linecap="round"/>
          <ellipse cx="73" cy="94" rx="4" ry="2.5" fill="#9a3412"/>
          <!-- Cozy hoodie body -->
          <path d="M58 104C58 104 92 98 118 112C128 118 124 134 106 134H64C52 134 50 116 58 104Z" fill="#ea580c"/>
          <!-- Pile of identical keys -->
          <g transform="translate(106 94) rotate(18)">
            <circle cx="10" cy="10" r="7" stroke="#eab308" stroke-width="3.5" fill="#fef08a"/>
            <path d="M17 10H34M27 10V16M32 10V15" stroke="#eab308" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <g transform="translate(115 112) rotate(-12)">
            <circle cx="10" cy="10" r="7" stroke="#ca8a04" stroke-width="3.5" fill="#fef08a"/>
            <path d="M17 10H34M27 10V16M32 10V15" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
          </g>
          <g transform="translate(42 118) rotate(-25)">
            <circle cx="8" cy="8" r="6" stroke="#eab308" stroke-width="3" fill="#fef08a"/>
            <path d="M14 8H28M22 8V13M26 8V12" stroke="#eab308" stroke-width="3" stroke-linecap="round"/>
          </g>
          <!-- Zzz text -->
          <text x="108" y="60" fill="#c2410c" font-family="sans-serif" font-weight="900" font-size="16">Z</text>
          <text x="122" y="48" fill="#ea580c" font-family="sans-serif" font-weight="900" font-size="13">z</text>
          <text x="132" y="39" fill="#fb923c" font-family="sans-serif" font-weight="900" font-size="10">z</text>
        </svg>
      `;
    case 5:
    default:
      return `
        <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="lv5Bg" x1="20" y1="20" x2="160" y2="160" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#fee2e2"/>
              <stop offset="100%" stop-color="#fecaca"/>
            </linearGradient>
          </defs>
          <circle cx="90" cy="90" r="80" fill="url(#lv5Bg)"/>
          <!-- Siren rays -->
          <path d="M90 18V28M52 28L59 36M128 28L121 36" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"/>
          <!-- Warning Siren on top -->
          <path d="M76 48C76 38 82 32 90 32C98 32 104 38 104 48H76Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <rect x="72" y="47" width="36" height="6" rx="2" fill="#7f1d1d"/>
          <!-- Panic Monster Body -->
          <path d="M50 116C50 86 66 64 90 64C114 64 130 86 130 116V142L116 134L103 144L90 134L77 144L64 134L50 142V116Z" fill="#e11d48"/>
          <!-- Wide panicked eyes -->
          <circle cx="76" cy="92" r="10" fill="#ffffff"/>
          <circle cx="104" cy="92" r="10" fill="#ffffff"/>
          <circle cx="76" cy="92" r="3.5" fill="#0f172a"/>
          <circle cx="104" cy="92" r="3.5" fill="#0f172a"/>
          <!-- Screaming mouth -->
          <ellipse cx="90" cy="115" rx="13" ry="9" fill="#450a0a"/>
          <path d="M82 110H98" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Broken padlock -->
          <rect x="118" y="114" width="28" height="22" rx="4" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>
          <path d="M124 114V105C124 100 128 97 132 97C136 97 139 99 140 103" stroke="#92400e" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M132 122V129" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
          <!-- Exclamation marks -->
          <path d="M36 74L32 92M31 99V101" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
          <path d="M144 74L148 92M149 99V101" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>
        </svg>
      `;
  }
}

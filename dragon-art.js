/**
 * ============================================================================
 *  DRAGON RIDER ARTWORK ENGINE — SCULPTED DRAGONS & 7-CANDLE DRAGON CAKE
 * ============================================================================
 */

window.DragonArt = (() => {
  const DRAGONS = [
    {
      id: "nightshadow",
      name: "Night Shadow",
      dragonClass: "Strike Class",
      powerColor: "#38bdf8",
      tagline: "Sleek midnight flyer with electric plasma fire!",
      svg: `
        <svg viewBox="0 0 280 170" class="dragon-card-svg" aria-hidden="true">
          <defs>
            <radialGradient id="glow-ns" cx="76%" cy="38%" r="36%">
              <stop offset="0%" stop-color="#e0f2fe"/>
              <stop offset="40%" stop-color="#38bdf8" stop-opacity="0.85"/>
              <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="body-ns" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#1e293b"/>
              <stop offset="65%" stop-color="#0f172a"/>
              <stop offset="100%" stop-color="#020617"/>
            </linearGradient>
          </defs>
          <g class="dragon-fly-group">
            <g class="dragon-fly-breath">
              <circle cx="222" cy="64" r="34" fill="url(#glow-ns)"/>
              <path d="M186 72 L222 60 L205 69 L232 68 L200 78 Z" fill="#e0f2fe" opacity="0.9"/>
            </g>
            <g class="dragon-fly-wing-back">
              <path d="M136 80 C118 24, 76 10, 56 20 C80 34, 94 56, 106 82 Z"
                    fill="#1e293b" stroke="#64748b" stroke-width="1.2" opacity="0.85"/>
            </g>
            <g class="dragon-fly-wing">
              <path d="M126 84 C96 22, 38 14, 16 42 C46 50, 58 68, 56 84 C36 82, 22 96, 20 112 C54 100, 82 104, 114 106 Z"
                    fill="url(#body-ns)" stroke="#38bdf8" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M114 88 C78 60, 46 52, 22 46 M112 96 C78 86, 48 88, 24 106"
                    fill="none" stroke="#38bdf8" stroke-width="1" opacity="0.45"/>
            </g>
            <path d="M104 106 C76 124, 52 146, 32 142 C44 154, 66 154, 86 138 C104 124, 126 116, 148 106 C162 98, 166 84, 152 74 C138 72, 120 86, 104 106 Z"
                  fill="url(#body-ns)" stroke="#475569" stroke-width="1.5"/>
            <path d="M36 140 C20 130, 12 142, 24 152 C14 160, 28 166, 42 150 Z" fill="#ef4444" stroke="#fca5a5" stroke-width="1" opacity="0.92"/>
            <path d="M144 74 C154 58, 174 54, 190 64 C186 74, 174 82, 160 86 L146 92 Z"
                  fill="url(#body-ns)" stroke="#38bdf8" stroke-width="1.4"/>
            <path d="M148 66 L132 42 L152 60 M158 62 L150 40 L166 58" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2"/>
            <ellipse cx="170" cy="67" rx="5" ry="3.4" fill="#34d399"/>
            <circle cx="170" cy="67" r="1.7" fill="#020617"/>
            <circle cx="169" cy="66" r="0.9" fill="#ffffff"/>
            <path d="M126 86 L134 80 L142 74" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="3 5"/>
          </g>
        </svg>
      `
    },
    {
      id: "emberwing",
      name: "Emberwing",
      dragonClass: "Stoker Class",
      powerColor: "#f59e0b",
      tagline: "Blazing flame-bearer with roaring birthday fire!",
      svg: `
        <svg viewBox="0 0 280 170" class="dragon-card-svg" aria-hidden="true">
          <defs>
            <radialGradient id="glow-ew" cx="80%" cy="40%" r="36%">
              <stop offset="0%" stop-color="#fef3c7"/>
              <stop offset="45%" stop-color="#f59e0b" stop-opacity="0.88"/>
              <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
            </radialGradient>
            <linearGradient id="body-ew" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#9a3412"/>
              <stop offset="65%" stop-color="#431407"/>
              <stop offset="100%" stop-color="#1c0a04"/>
            </linearGradient>
          </defs>
          <g class="dragon-fly-group">
            <g class="dragon-fly-breath">
              <circle cx="224" cy="66" r="36" fill="url(#glow-ew)"/>
              <path d="M186 72 C206 58, 224 58, 240 46 C234 62, 226 68, 244 74 C222 84, 206 82, 186 76 Z" fill="#fbbf24" opacity="0.9"/>
            </g>
            <g class="dragon-fly-wing">
              <path d="M130 84 C112 24, 58 14, 30 40 C52 54, 62 70, 58 86 C36 86, 26 98, 30 114 C62 102, 88 104, 118 106 Z"
                    fill="url(#body-ew)" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
            <path d="M114 104 C88 124, 54 140, 38 126 C30 116, 44 108, 54 116 C64 124, 88 112, 112 94 C132 80, 152 78, 164 88 C164 102, 142 114, 114 104 Z"
                  fill="url(#body-ew)" stroke="#fb923c" stroke-width="1.4"/>
            <path d="M152 84 C162 66, 178 62, 194 70 C188 80, 176 88, 162 90 Z" fill="url(#body-ew)" stroke="#fbbf24" stroke-width="1.4"/>
            <path d="M156 70 C142 44, 128 40, 120 48 C134 52, 144 60, 150 72 Z" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.1"/>
            <circle cx="174" cy="73" r="3.6" fill="#fef08a"/>
            <circle cx="174" cy="73" r="1.5" fill="#1c0a04"/>
            <path d="M122 88 L128 74 L135 84 L142 70 L149 80" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round"/>
          </g>
        </svg>
      `
    },
    {
      id: "skyglide",
      name: "Skyglide",
      dragonClass: "Sharp Class",
      powerColor: "#22d3ee",
      tagline: "Razor-winged acrobat of the clouds!",
      svg: `
        <svg viewBox="0 0 280 170" class="dragon-card-svg" aria-hidden="true">
          <defs>
            <linearGradient id="body-sg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#0284c7"/>
              <stop offset="60%" stop-color="#0c4a6e"/>
              <stop offset="100%" stop-color="#082f49"/>
            </linearGradient>
          </defs>
          <path d="M22 48 C68 38, 96 54, 138 38 M20 132 C76 146, 118 134, 162 150"
                fill="none" stroke="#22d3ee" stroke-width="1.6" stroke-dasharray="7 5" opacity="0.55" class="dragon-fly-breath"/>
          <g class="dragon-fly-group">
            <g class="dragon-fly-wing">
              <path d="M130 82 L44 20 L78 72 L24 80 L84 98 L54 124 L120 100 Z"
                    fill="url(#body-sg)" stroke="#67e8f9" stroke-width="1.5" stroke-linejoin="round"/>
            </g>
            <path d="M100 100 C78 120, 60 138, 42 150 C66 142, 96 124, 122 108 C142 94, 160 86, 172 78 C160 70, 142 74, 124 84 Z"
                  fill="url(#body-sg)" stroke="#38bdf8" stroke-width="1.4"/>
            <path d="M162 78 L206 70 L174 88 Z" fill="url(#body-sg)" stroke="#67e8f9" stroke-width="1.4"/>
            <path d="M156 72 L134 38 L166 66 M164 70 L150 32 L174 66" fill="#22d3ee" stroke="#cffafe" stroke-width="1.1"/>
            <circle cx="177" cy="76" r="3.4" fill="#fef08a"/>
            <circle cx="177" cy="76" r="1.4" fill="#082f49"/>
          </g>
        </svg>
      `
    },
    {
      id: "boulderhorn",
      name: "Boulderhorn",
      dragonClass: "Boulder Class",
      powerColor: "#34d399",
      tagline: "Armored treasure guardian with a heart of gold!",
      svg: `
        <svg viewBox="0 0 280 170" class="dragon-card-svg" aria-hidden="true">
          <defs>
            <linearGradient id="body-bh" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#059669"/>
              <stop offset="60%" stop-color="#065f46"/>
              <stop offset="100%" stop-color="#022c22"/>
            </linearGradient>
          </defs>
          <g class="dragon-fly-group">
            <g class="dragon-fly-wing-back">
              <path d="M132 72 C122 38, 96 32, 88 50 C98 62, 112 70, 124 74 Z" fill="url(#body-bh)" stroke="#6ee7b7" stroke-width="1.3"/>
            </g>
            <g class="dragon-fly-wing">
              <path d="M120 74 C104 42, 74 38, 68 56 C78 68, 96 74, 114 78 Z" fill="#10b981" fill-opacity="0.72" stroke="#a7f3d0" stroke-width="1.3"/>
            </g>
            <path d="M70 112 C52 122, 42 114, 34 102 C24 110, 26 128, 42 132 C60 134, 82 124, 98 118 C124 126, 156 120, 170 104 C180 90, 170 72, 150 68 C122 66, 94 80, 70 112 Z"
                  fill="url(#body-bh)" stroke="#34d399" stroke-width="1.6"/>
            <path d="M162 80 C176 68, 198 70, 208 84 C206 98, 186 108, 166 102 Z" fill="url(#body-bh)" stroke="#34d399" stroke-width="1.5"/>
            <path d="M196 76 L214 56 L204 82 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.2"/>
            <circle cx="184" cy="83" r="3.6" fill="#fef08a"/>
            <circle cx="184" cy="83" r="1.5" fill="#022c22"/>
            <ellipse cx="116" cy="94" rx="11" ry="6" fill="none" stroke="#6ee7b7" stroke-width="1.3" opacity="0.65"/>
            <ellipse cx="138" cy="92" rx="12" ry="7" fill="none" stroke="#6ee7b7" stroke-width="1.3" opacity="0.65"/>
          </g>
        </svg>
      `
    }
  ];

  function getGateDragonSVG() {
    return `
      <svg id="gate-dragon-svg" viewBox="0 0 760 440" role="img" aria-label="Interactive Night Dragon guarding the glowing Dragon Egg">
        <defs>
          <radialGradient id="gate-aura" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stop-color="var(--accent-glow)" stop-opacity="0.6"/>
            <stop offset="55%" stop-color="var(--accent-secondary)" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
          <linearGradient id="gate-dragon-skin" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#22304a"/>
            <stop offset="48%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#050914"/>
          </linearGradient>
          <linearGradient id="gate-wing-membrane" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e293b" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#060c1a" stop-opacity="0.98"/>
          </linearGradient>
          <linearGradient id="gate-egg-grad" x1="25%" y1="10%" x2="80%" y2="95%">
            <stop offset="0%" stop-color="#3b4d6b"/>
            <stop offset="45%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#070d1a"/>
          </linearGradient>
          <filter id="gate-plasma-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <clipPath id="gate-eye-clip-l">
            <path d="M332 132 Q349 120 364 134 Q349 147 332 132 Z"/>
          </clipPath>
          <clipPath id="gate-eye-clip-r">
            <path d="M428 132 Q411 120 396 134 Q411 147 428 132 Z"/>
          </clipPath>
        </defs>

        <circle cx="380" cy="238" r="225" fill="url(#gate-aura)"/>

        <g class="dragon-wings">
          <path d="M322 184 C258 88, 134 38, 42 74 C76 112, 86 156, 72 198 C98 188, 126 196, 134 222 C164 206, 198 214, 212 240 C244 222, 280 232, 304 256 Z"
                fill="url(#gate-wing-membrane)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M312 186 C238 118, 136 82, 46 76 M304 204 C228 158, 146 154, 76 194 M302 224 C244 198, 186 202, 136 220"
                fill="none" stroke="var(--accent-primary)" stroke-width="1.6" opacity="0.48" stroke-linecap="round"/>
          <path d="M42 74 L28 60 L54 70" fill="var(--accent-primary)" opacity="0.65"/>

          <path d="M438 184 C502 88, 626 38, 718 74 C684 112, 674 156, 688 198 C662 188, 634 196, 626 222 C596 206, 562 214, 548 240 C516 222, 480 232, 456 256 Z"
                fill="url(#gate-wing-membrane)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M448 186 C522 118, 624 82, 714 76 M456 204 C532 158, 614 154, 684 194 M458 224 C516 198, 574 202, 624 220"
                fill="none" stroke="var(--accent-primary)" stroke-width="1.6" opacity="0.48" stroke-linecap="round"/>
          <path d="M718 74 L732 60 L706 70" fill="var(--accent-primary)" opacity="0.65"/>
        </g>

        <path d="M294 316 C214 334, 152 380, 198 402 C232 418, 278 398, 304 374"
              fill="none" stroke="#0b1222" stroke-width="24" stroke-linecap="round"/>
        <path d="M294 316 C214 334, 152 380, 198 402 C232 418, 278 398, 304 374"
              fill="none" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
        <path d="M180 390 C142 372, 126 392, 150 408 C130 422, 152 436, 184 410 Z"
              fill="#dc2626" stroke="#fca5a5" stroke-width="1.4" opacity="0.92"/>
        <path d="M188 386 C168 358, 192 348, 206 376 Z"
              fill="#0f172a" stroke="#475569" stroke-width="1.4"/>

        <path d="M292 320 C294 236, 326 176, 380 176 C434 176, 466 236, 468 320 Z"
              fill="url(#gate-dragon-skin)" stroke="#334155" stroke-width="2.2"/>
        <path id="dragon-chest-glow"
              d="M352 214 L380 228 L408 214 M344 238 L380 254 L416 238 M352 264 L380 278 L408 264"
              fill="none" stroke="var(--accent-primary)" stroke-width="2.8" stroke-linecap="round" opacity="0.5" filter="url(#gate-plasma-glow)"/>

        <g class="dragon-head">
          <path d="M332 108 C294 58, 256 48, 240 66 C262 88, 290 108, 320 124 Z"
                fill="url(#gate-dragon-skin)" stroke="#475569" stroke-width="2"/>
          <path d="M428 108 C466 58, 504 48, 520 66 C498 88, 470 108, 440 124 Z"
                fill="url(#gate-dragon-skin)" stroke="#475569" stroke-width="2"/>
          <path d="M348 92 C336 62, 316 54, 306 66 C316 82, 328 94, 342 104 Z"
                fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
          <path d="M412 92 C424 62, 444 54, 454 66 C444 82, 432 94, 418 104 Z"
                fill="#1e293b" stroke="#475569" stroke-width="1.6"/>
          <path d="M318 136 C314 96, 346 82, 380 82 C414 82, 446 96, 442 136 C438 168, 412 186, 380 186 C348 186, 322 168, 318 136 Z"
                fill="url(#gate-dragon-skin)" stroke="#475569" stroke-width="2.2"/>
          <path d="M318 138 L296 146 L318 156 M442 138 L464 146 L442 156" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
          <circle cx="368" cy="154" r="2.6" fill="var(--accent-primary)" opacity="0.7"/>
          <circle cx="392" cy="154" r="2.6" fill="var(--accent-primary)" opacity="0.7"/>
          <path d="M360 166 Q380 176 400 166" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>

          <g>
            <path d="M332 132 Q349 120 364 134 Q349 147 332 132 Z" fill="#34d399" filter="url(#gate-plasma-glow)"/>
            <g clip-path="url(#gate-eye-clip-l)">
              <g id="dragon-eye-l" transform="translate(0,0)">
                <ellipse id="dragon-pupil-l" cx="348" cy="133" rx="4.5" ry="10.5" fill="#040812"/>
                <circle cx="344" cy="129" r="2.8" fill="#ffffff" opacity="0.95"/>
                <circle cx="352" cy="136" r="1.2" fill="#ffffff" opacity="0.7"/>
              </g>
            </g>
            <path d="M332 132 Q349 120 364 134 Q349 147 332 132 Z" fill="none" stroke="#060b16" stroke-width="2"/>
          </g>
          <g>
            <path d="M428 132 Q411 120 396 134 Q411 147 428 132 Z" fill="#34d399" filter="url(#gate-plasma-glow)"/>
            <g clip-path="url(#gate-eye-clip-r)">
              <g id="dragon-eye-r" transform="translate(0,0)">
                <ellipse id="dragon-pupil-r" cx="412" cy="133" rx="4.5" ry="10.5" fill="#040812"/>
                <circle cx="408" cy="129" r="2.8" fill="#ffffff" opacity="0.95"/>
                <circle cx="416" cy="136" r="1.2" fill="#ffffff" opacity="0.7"/>
              </g>
            </g>
            <path d="M428 132 Q411 120 396 134 Q411 147 428 132 Z" fill="none" stroke="#060b16" stroke-width="2"/>
          </g>
        </g>

        <path d="M254 366 L506 366 L534 406 L226 406 Z" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <path d="M276 346 L484 346 L500 366 L260 366 Z" fill="#334155" stroke="#64748b" stroke-width="1.6"/>
        <path d="M286 350 C286 332, 316 328, 326 348 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>
        <path d="M474 350 C474 332, 444 328, 434 348 Z" fill="#0f172a" stroke="#475569" stroke-width="2"/>

        <g id="dragon-egg-group" class="egg-interactive">
          <ellipse cx="380" cy="354" rx="58" ry="10" fill="#020617" opacity="0.75"/>
          <path d="M380 226 C418 226, 440 268, 436 312 C432 342, 408 356, 380 356 C352 356, 328 342, 324 312 C320 268, 342 226, 380 226 Z"
                fill="url(#gate-egg-grad)" stroke="var(--accent-primary)" stroke-width="2.4" filter="url(#gate-plasma-glow)"/>
          <path d="M380 228 L372 256 L390 272 L366 296 L384 322 L374 348"
                fill="none" stroke="var(--accent-primary)" stroke-width="3.2" stroke-linecap="round" filter="url(#gate-plasma-glow)"/>
          <path d="M332 296 L354 286 L366 296 M428 294 L404 282 L390 272"
                fill="none" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" opacity="0.85"/>
          <text x="380" y="314" text-anchor="middle" fill="#fde68a" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="34" filter="url(#gate-plasma-glow)">7</text>
        </g>

        <g id="egg-hatched-reveal" opacity="0" pointer-events="none">
          <path d="M326 316 L344 298 L362 316 L380 296 L398 316 L416 298 L434 316 C430 344, 408 356, 380 356 C352 356, 330 344, 326 316 Z"
                fill="url(#gate-egg-grad)" stroke="var(--accent-primary)" stroke-width="2.4"/>
          <path d="M352 304 C350 264, 362 246, 380 246 C398 246, 410 264, 408 304 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2"/>
          <path d="M356 256 L340 234 L366 248 M404 256 L420 234 L394 248" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <circle cx="368" cy="272" r="6" fill="#34d399"/>
          <circle cx="392" cy="272" r="6" fill="#34d399"/>
          <circle cx="368" cy="272" r="2.8" fill="#040812"/>
          <circle cx="392" cy="272" r="2.8" fill="#040812"/>
          <circle cx="366" cy="270" r="1.5" fill="#fff"/>
          <circle cx="390" cy="270" r="1.5" fill="#fff"/>
          <path d="M370 286 Q380 294 390 286" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function getHeroDragonSVG() {
    return `
      <svg id="hero-dragon-svg" viewBox="0 0 860 310" role="button" tabindex="0" aria-label="Interactive Hero Night Dragon — tap to fire a celebratory plasma blast">
        <defs>
          <radialGradient id="hero-moon-glow" cx="50%" cy="48%" r="44%">
            <stop offset="0%" stop-color="var(--accent-glow)" stop-opacity="0.72"/>
            <stop offset="52%" stop-color="var(--accent-secondary)" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
          <linearGradient id="hero-dragon-body" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#25344f"/>
            <stop offset="50%" stop-color="#0f172a"/>
            <stop offset="100%" stop-color="#050914"/>
          </linearGradient>
          <linearGradient id="hero-wing-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e293b" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="#070d1d" stop-opacity="0.98"/>
          </linearGradient>
          <linearGradient id="plasma-fire-beam" x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="40%" stop-color="var(--accent-primary)"/>
            <stop offset="100%" stop-color="var(--accent-secondary)" stop-opacity="0"/>
          </linearGradient>
          <filter id="hero-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <circle cx="430" cy="148" r="138" fill="url(#hero-moon-glow)"/>
        <circle cx="430" cy="140" r="96" fill="none" stroke="var(--gold)" stroke-width="1.2" stroke-dasharray="6 8" opacity="0.4"/>

        <g class="hero-dragon-wings">
          <path d="M368 158 C294 64, 152 16, 26 42 C72 86, 86 138, 66 188 C102 174, 134 182, 148 212 C182 192, 224 202, 244 232 C282 212, 326 218, 360 236 Z"
                fill="url(#hero-wing-grad)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M358 162 C270 94, 146 54, 32 46 M352 178 C258 132, 162 134, 72 184 M352 198 C278 176, 206 184, 150 208"
                fill="none" stroke="var(--accent-primary)" stroke-width="1.8" opacity="0.52" stroke-linecap="round"/>
          <path d="M26 42 L10 26 L44 38" fill="var(--accent-primary)" opacity="0.8"/>

          <path d="M492 158 C566 64, 708 16, 834 42 C788 86, 774 138, 794 188 C758 174, 726 182, 712 212 C678 192, 636 202, 616 232 C578 212, 534 218, 500 236 Z"
                fill="url(#hero-wing-grad)" stroke="#334155" stroke-width="2.2" stroke-linejoin="round"/>
          <path d="M502 162 C590 94, 714 54, 828 46 M508 178 C602 132, 698 134, 788 184 M508 198 C582 176, 654 184, 710 208"
                fill="none" stroke="var(--accent-primary)" stroke-width="1.8" opacity="0.52" stroke-linecap="round"/>
          <path d="M834 42 L850 26 L816 38" fill="var(--accent-primary)" opacity="0.8"/>
        </g>

        <path d="M366 238 C294 258, 224 282, 174 264" fill="none" stroke="#0f172a" stroke-width="16" stroke-linecap="round"/>
        <path d="M366 238 C294 258, 224 282, 174 264" fill="none" stroke="#334155" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M174 264 C144 246, 130 264, 152 280 C138 294, 160 302, 182 276 Z"
              fill="#dc2626" stroke="#fca5a5" stroke-width="1.4"/>

        <path d="M360 250 C358 182, 384 142, 430 142 C476 142, 502 182, 500 250 Z"
              fill="url(#hero-dragon-body)" stroke="#475569" stroke-width="2"/>
        <path d="M404 176 L430 190 L456 176 M398 198 L430 214 L462 198"
              fill="none" stroke="var(--accent-primary)" stroke-width="2.6" stroke-linecap="round" filter="url(#hero-glow)"/>

        <g class="dragon-head">
          <path d="M388 86 C352 44, 316 34, 300 50 C320 70, 348 88, 376 102 Z"
                fill="url(#hero-dragon-body)" stroke="#475569" stroke-width="2"/>
          <path d="M472 86 C508 44, 544 34, 560 50 C540 70, 512 88, 484 102 Z"
                fill="url(#hero-dragon-body)" stroke="#475569" stroke-width="2"/>
          <path d="M402 74 C392 48, 374 42, 366 54 C374 68, 386 78, 396 86 Z" fill="#1e293b" stroke="#475569" stroke-width="1.4"/>
          <path d="M458 74 C468 48, 486 42, 494 54 C486 68, 474 78, 464 86 Z" fill="#1e293b" stroke="#475569" stroke-width="1.4"/>

          <path d="M374 114 C370 78, 400 66, 430 66 C460 66, 490 78, 486 114 C482 142, 458 158, 430 158 C402 158, 378 142, 374 114 Z"
                fill="url(#hero-dragon-body)" stroke="#475569" stroke-width="2.2"/>
          <path d="M388 110 Q403 98 416 112 Q403 124 388 110 Z" fill="#34d399" filter="url(#hero-glow)"/>
          <ellipse cx="402" cy="111" rx="5.5" ry="9" fill="#040812"/>
          <circle cx="399" cy="107" r="2.6" fill="#ffffff"/>

          <path d="M472 110 Q457 98 444 112 Q457 124 472 110 Z" fill="#34d399" filter="url(#hero-glow)"/>
          <ellipse cx="458" cy="111" rx="5.5" ry="9" fill="#040812"/>
          <circle cx="455" cy="107" r="2.6" fill="#ffffff"/>

          <path d="M412 138 Q430 148 448 138" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round"/>
          <circle cx="418" cy="128" r="2.4" fill="var(--accent-primary)" opacity="0.8"/>
          <circle cx="442" cy="128" r="2.4" fill="var(--accent-primary)" opacity="0.8"/>
        </g>

        <g transform="translate(430, 248)">
          <circle r="44" fill="#091122" stroke="var(--gold)" stroke-width="3" filter="url(#hero-glow)"/>
          <circle r="36" fill="none" stroke="var(--accent-primary)" stroke-width="1.5" stroke-dasharray="4 4"/>
          <text y="12" text-anchor="middle" fill="#fde68a" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="40">7</text>
          <text y="28" text-anchor="middle" fill="var(--accent-primary)" font-family="Cinzel, Georgia, serif" font-weight="800" font-size="9" letter-spacing="2">LEVEL</text>
        </g>

        <path d="M368 238 C368 220, 390 220, 392 246 M492 238 C492 220, 470 220, 468 246"
              fill="#0f172a" stroke="#64748b" stroke-width="2.2" stroke-linecap="round"/>

        <g id="hero-plasma-burst" opacity="0" pointer-events="none">
          <path d="M430 62 L396 4 L430 20 L464 4 Z" fill="url(#plasma-fire-beam)" filter="url(#hero-glow)"/>
          <circle cx="430" cy="48" r="22" fill="#e0f2fe" opacity="0.85" filter="url(#hero-glow)"/>
        </g>
      </svg>
    `;
  }

  /**
   * Interactive 7-Candle Dragon Birthday Cake SVG (Guests tap candles to light!)
   */
  function getDragonCakeSVG() {
    const candleXs = [132, 168, 204, 240, 276, 312, 348];
    return `
      <svg id="dragon-cake-svg" viewBox="0 0 480 250" role="img" aria-label="Interactive 7-candle Dragon Birthday Cake">
        <defs>
          <linearGradient id="cake-tier-1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0f172a"/>
            <stop offset="50%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="cake-frosting" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="50%" stop-color="#818cf8"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
          <radialGradient id="flame-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="45%" stop-color="#fbbf24" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Plate -->
        <ellipse cx="240" cy="224" rx="185" ry="16" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
        <!-- Bottom Tier -->
        <rect x="86" y="156" width="308" height="62" rx="14" fill="url(#cake-tier-1)" stroke="#475569" stroke-width="2"/>
        <path d="M86 168 Q112 186 138 168 T190 168 T242 168 T294 168 T346 168 T394 168" fill="none" stroke="url(#cake-frosting)" stroke-width="5" stroke-linecap="round"/>

        <!-- Top Tier -->
        <rect x="114" y="102" width="252" height="56" rx="14" fill="url(#cake-tier-1)" stroke="#38bdf8" stroke-width="2"/>
        <path d="M114 114 Q140 130 166 114 T218 114 T270 114 T322 114 T366 114" fill="none" stroke="#fbbf24" stroke-width="4.5" stroke-linecap="round"/>

        <!-- Dragon Crest Emblem on Cake -->
        <circle cx="240" cy="188" r="21" fill="#091122" stroke="#fbbf24" stroke-width="2"/>
        <text x="240" y="196" text-anchor="middle" fill="#fde68a" font-family="Cinzel, Georgia, serif" font-weight="900" font-size="22">7</text>

        <!-- 7 Interactive Dragon Candles -->
        ${candleXs
          .map(
            (cx, i) => `
          <g class="cake-candle" data-candle-index="${i}" tabindex="0" role="button" aria-label="Light dragon candle ${i + 1}">
            <rect x="${cx - 10}" y="30" width="20" height="72" fill="transparent"/>
            <rect x="${cx - 5}" y="60" width="10" height="42" rx="3" fill="${i % 2 === 0 ? "#38bdf8" : "#fbbf24"}" stroke="#0f172a" stroke-width="1.2"/>
            <line x1="${cx}" y1="53" x2="${cx}" y2="60" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>
            <g class="candle-flame" id="candle-flame-${i}">
              <circle cx="${cx}" cy="44" r="16" fill="url(#flame-glow)" opacity="0.65"/>
              <path d="M${cx} 28 C${cx + 7} 39, ${cx + 6} 50, ${cx} 53 C${cx - 6} 50, ${cx - 7} 39, ${cx} 28 Z" fill="#fbbf24"/>
              <path d="M${cx} 35 C${cx + 3.5} 42, ${cx + 3} 49, ${cx} 51 C${cx - 3} 49, ${cx - 3.5} 42, ${cx} 35 Z" fill="#e0f2fe"/>
            </g>
          </g>
        `
          )
          .join("")}
      </svg>
    `;
  }

  return {
    DRAGONS,
    getGateDragonSVG,
    getHeroDragonSVG,
    getDragonCakeSVG
  };
})();

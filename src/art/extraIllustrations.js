// ============================================================================
// High-Detail Storybook SVG Illustrations for New Categories:
// Vegetables, Fruits, Transport, and Galaxy/Space (240x240 viewBox)
// Uses soft gradients, highlights, and crisp contours that also convert
// cleanly to uncolored coloring-book line art in Rub-to-Reveal mode.
// ============================================================================

export const EXTRA_ART = {
  // === VEGETABLES (خضار) ===
  carrot: `
    <defs>
      <linearGradient id="g-carrot" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F5A254"/>
        <stop offset="100%" stop-color="#D96B38"/>
      </linearGradient>
    </defs>
    <path d="M138 72 Q150 38 170 46 Q158 64 148 76 Z" fill="#6FA36B" stroke="#395737" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M148 78 Q178 52 190 70 Q168 82 152 86 Z" fill="#82B67C" stroke="#395737" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M150 86 Q188 78 188 96 Q166 98 152 94 Z" fill="#63965F" stroke="#395737" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M142 74 C162 84 166 106 150 124 L82 192 C70 202 54 190 62 176 L116 86 C124 72 134 70 142 74 Z"
          fill="url(#g-carrot)" stroke="#613722" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M118 106 Q132 114 140 124 M100 132 Q114 140 122 148 M84 158 Q96 164 102 170" fill="none" stroke="#B55226" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M126 90 L78 168" fill="none" stroke="#FCD2A4" stroke-width="5" opacity="0.6" stroke-linecap="round"/>
  `,
  tomato: `
    <defs>
      <radialGradient id="g-tomato" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#EE7A68"/>
        <stop offset="100%" stop-color="#C8463B"/>
      </radialGradient>
    </defs>
    <path d="M120 76 C80 72 48 102 50 142 C52 184 86 204 120 200 C154 204 188 184 190 142 C192 102 160 72 120 76 Z"
          fill="url(#g-tomato)" stroke="#5E2622" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M120 50 Q122 66 120 78" fill="none" stroke="#4D7849" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M120 78 L92 66 L104 86 L78 96 L112 94 L120 108 L128 94 L162 96 L136 86 L148 66 Z"
          fill="#6FA36B" stroke="#395737" stroke-width="3.6" stroke-linejoin="round"/>
    <path d="M76 118 Q68 138 78 158" fill="none" stroke="#F8B5AA" stroke-width="7" opacity="0.7" stroke-linecap="round"/>
    <circle cx="88" cy="108" r="4.5" fill="#FDE0DA" stroke="none"/>
  `,
  cucumber: `
    <defs>
      <linearGradient id="g-cuc" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8BC07C"/>
        <stop offset="100%" stop-color="#4F824B"/>
      </linearGradient>
    </defs>
    <path d="M168 62 C186 76 184 106 164 134 C140 168 104 192 74 192 C54 192 48 172 62 152 C82 126 114 96 138 72 C150 60 160 56 168 62 Z"
          fill="url(#g-cuc)" stroke="#325230" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M164 60 Q176 48 182 54" fill="none" stroke="#4E7347" stroke-width="5" stroke-linecap="round"/>
    <path d="M84 166 Q116 142 150 96" fill="none" stroke="#B4DCAA" stroke-width="5" opacity="0.6" stroke-linecap="round"/>
    <circle cx="136" cy="116" r="3.5" fill="#3B6338" class="keep-dot"/>
    <circle cx="112" cy="144" r="3.5" fill="#3B6338" class="keep-dot"/>
    <circle cx="148" cy="92" r="3" fill="#3B6338" class="keep-dot"/>
    <circle cx="92" cy="166" r="3.5" fill="#3B6338" class="keep-dot"/>
  `,
  potato: `
    <defs>
      <radialGradient id="g-pot" cx="38%" cy="36%" r="68%">
        <stop offset="0%" stop-color="#E7C89C"/>
        <stop offset="100%" stop-color="#BA9263"/>
      </radialGradient>
    </defs>
    <path d="M64 138 C54 104 82 70 124 72 C164 74 190 104 186 140 C182 176 150 194 114 192 C82 190 70 164 64 138 Z"
          fill="url(#g-pot)" stroke="#5C442B" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="94" cy="108" rx="9" ry="5" transform="rotate(-18 94 108)" fill="#9E764B" opacity="0.55" stroke="none"/>
    <ellipse cx="148" cy="130" rx="8" ry="4.5" transform="rotate(14 148 130)" fill="#9E764B" opacity="0.55" stroke="none"/>
    <ellipse cx="116" cy="162" rx="10" ry="5" fill="#9E764B" opacity="0.5" stroke="none"/>
    <circle cx="102" cy="126" r="4.5" fill="#473420" class="keep-dot"/>
    <circle cx="136" cy="126" r="4.5" fill="#473420" class="keep-dot"/>
    <path d="M111 142 Q119 150 127 142" fill="none" stroke="#473420" stroke-width="3.2" stroke-linecap="round"/>
  `,
  broccoli: `
    <path d="M104 132 L98 198 Q120 206 142 198 L136 132 Z" fill="#9AC487" stroke="#3F5E38" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M114 146 V188 M126 148 V186" fill="none" stroke="#6E9962" stroke-width="3.2" stroke-linecap="round"/>
    <g fill="#5F9459" stroke="#32522E" stroke-width="4.2">
      <circle cx="76" cy="112" r="30"/>
      <circle cx="164" cy="112" r="30"/>
      <circle cx="96" cy="82" r="32"/>
      <circle cx="144" cy="82" r="32"/>
      <circle cx="120" cy="70" r="34"/>
      <circle cx="120" cy="112" r="34" stroke="none"/>
    </g>
    <circle cx="106" cy="72" r="8" fill="#82B87A" opacity="0.6" stroke="none"/>
    <circle cx="152" cy="96" r="7" fill="#82B87A" opacity="0.6" stroke="none"/>
    <circle cx="80" cy="102" r="6" fill="#82B87A" opacity="0.6" stroke="none"/>
  `,
  eggplant: `
    <defs>
      <linearGradient id="g-egg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#8B6399"/>
        <stop offset="100%" stop-color="#583668"/>
      </linearGradient>
    </defs>
    <path d="M142 74 C162 94 176 138 158 174 C142 204 94 206 72 184 C52 164 60 132 84 114 C104 98 114 82 122 68 Z"
          fill="url(#g-egg)" stroke="#382242" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M126 48 Q134 58 134 72" fill="none" stroke="#4D7849" stroke-width="7" stroke-linecap="round"/>
    <path d="M114 70 Q134 62 150 78 L142 96 L128 84 L118 98 L108 82 Z" fill="#70A36B" stroke="#395737" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M84 142 Q76 160 90 176" fill="none" stroke="#C6A6D4" stroke-width="7" opacity="0.6" stroke-linecap="round"/>
  `,
  pepper: `
    <defs>
      <linearGradient id="g-pep" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F2CC5C"/>
        <stop offset="100%" stop-color="#DE9E36"/>
      </linearGradient>
    </defs>
    <path d="M120 48 Q128 58 122 76" fill="none" stroke="#4D7849" stroke-width="7.5" stroke-linecap="round"/>
    <path d="M82 82 C62 84 54 114 62 154 C68 186 86 198 102 192 C112 200 128 200 138 192 C154 198 172 186 178 154 C186 114 178 84 158 82 C142 80 132 88 120 88 C108 88 98 80 82 82 Z"
          fill="url(#g-pep)" stroke="#6B4D1C" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M100 94 Q96 142 104 186 M140 94 Q144 142 136 186" fill="none" stroke="#BA8227" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M76 108 Q72 132 78 152" fill="none" stroke="#FFF2BE" stroke-width="6.5" opacity="0.7" stroke-linecap="round"/>
  `,

  // === FRUITS (فواكه) ===
  strawberry: `
    <defs>
      <radialGradient id="g-straw" cx="40%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#EC756B"/>
        <stop offset="100%" stop-color="#C64340"/>
      </radialGradient>
    </defs>
    <path d="M120 74 C82 72 58 98 66 138 C74 176 102 202 120 202 C138 202 166 176 174 138 C182 98 158 72 120 74 Z"
          fill="url(#g-straw)" stroke="#5E2323" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M120 50 V72" fill="none" stroke="#4B7847" stroke-width="6" stroke-linecap="round"/>
    <path d="M84 78 Q102 64 120 76 Q138 64 156 78 L140 94 L120 84 L100 94 Z"
          fill="#73A86E" stroke="#385735" stroke-width="3.8" stroke-linejoin="round"/>
    <g fill="#F8DE8B" stroke="none">
      <ellipse cx="96" cy="112" rx="3.2" ry="5"/>
      <ellipse cx="120" cy="108" rx="3.2" ry="5"/>
      <ellipse cx="144" cy="112" rx="3.2" ry="5"/>
      <ellipse cx="88" cy="140" rx="3.2" ry="5"/>
      <ellipse cx="110" cy="138" rx="3.2" ry="5"/>
      <ellipse cx="132" cy="138" rx="3.2" ry="5"/>
      <ellipse cx="152" cy="140" rx="3.2" ry="5"/>
      <ellipse cx="104" cy="168" rx="3.2" ry="5"/>
      <ellipse cx="134" cy="168" rx="3.2" ry="5"/>
      <ellipse cx="120" cy="184" rx="3" ry="4.5"/>
    </g>
  `,
  orange: `
    <defs>
      <radialGradient id="g-org" cx="38%" cy="32%" r="65%">
        <stop offset="0%" stop-color="#F7B85B"/>
        <stop offset="100%" stop-color="#DF7C33"/>
      </radialGradient>
    </defs>
    <path d="M120 66 Q122 48 130 44" fill="none" stroke="#6E4E34" stroke-width="6" stroke-linecap="round"/>
    <path d="M124 62 Q156 42 166 64 Q146 78 124 62 Z" fill="#73A86E" stroke="#385735" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="120" cy="132" r="64" fill="url(#g-org)" stroke="#663C1C" stroke-width="4.5"/>
    <path d="M84 102 Q72 124 82 148" fill="none" stroke="#FDE0AE" stroke-width="7" opacity="0.65" stroke-linecap="round"/>
    <circle cx="146" cy="112" r="3" fill="#BA6020" opacity="0.5" stroke="none"/>
    <circle cx="158" cy="130" r="2.8" fill="#BA6020" opacity="0.5" stroke="none"/>
    <circle cx="148" cy="150" r="3" fill="#BA6020" opacity="0.5" stroke="none"/>
  `,
  watermelon: `
    <path d="M42 116 A78 78 0 0 0 198 116 Z" fill="#5D9458" stroke="#31522E" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M52 116 A68 68 0 0 0 188 116 Z" fill="#EAF2DF" stroke="none"/>
    <path d="M60 116 A60 60 0 0 0 180 116 Z" fill="#E36D63" stroke="#5E2925" stroke-width="3.5" stroke-linejoin="round"/>
    <g fill="#3E322C" class="keep-dot">
      <ellipse cx="92" cy="136" rx="3.5" ry="5.5" transform="rotate(-20 92 136)"/>
      <ellipse cx="120" cy="142" rx="3.5" ry="5.5"/>
      <ellipse cx="148" cy="136" rx="3.5" ry="5.5" transform="rotate(20 148 136)"/>
      <ellipse cx="106" cy="158" rx="3" ry="5"/>
      <ellipse cx="134" cy="158" rx="3" ry="5"/>
    </g>
  `,
  grapes: `
    <path d="M120 44 V72" fill="none" stroke="#6E4F37" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M122 56 Q156 40 162 64 Q142 74 122 56 Z" fill="#77AA71" stroke="#395736" stroke-width="3.8" stroke-linejoin="round"/>
    <g fill="#8F69A8" stroke="#452F54" stroke-width="4">
      <circle cx="92" cy="96" r="20"/>
      <circle cx="120" cy="94" r="20"/>
      <circle cx="148" cy="96" r="20"/>
      <circle cx="104" cy="126" r="20"/>
      <circle cx="136" cy="126" r="20"/>
      <circle cx="120" cy="156" r="20"/>
      <circle cx="120" cy="184" r="17"/>
    </g>
    <g fill="#C6ABD8" opacity="0.65" stroke="none">
      <circle cx="86" cy="90" r="5"/>
      <circle cx="114" cy="88" r="5"/>
      <circle cx="142" cy="90" r="5"/>
      <circle cx="98" cy="120" r="5"/>
      <circle cx="130" cy="120" r="5"/>
      <circle cx="114" cy="150" r="5"/>
    </g>
  `,
  pear: `
    <defs>
      <radialGradient id="g-pear" cx="38%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#D4DE7A"/>
        <stop offset="100%" stop-color="#96B258"/>
      </radialGradient>
    </defs>
    <path d="M120 56 Q124 42 132 40" fill="none" stroke="#6E513A" stroke-width="6" stroke-linecap="round"/>
    <path d="M124 52 Q152 38 158 58 Q140 68 124 52 Z" fill="#70A36B" stroke="#395737" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M120 60 C98 60 92 84 86 106 C76 128 66 144 68 164 C70 192 94 204 120 202 C146 204 170 192 172 164 C174 144 164 128 154 106 C148 84 142 60 120 60 Z"
          fill="url(#g-pear)" stroke="#4A5C2C" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M88 148 Q84 168 96 182" fill="none" stroke="#F0F5C4" stroke-width="6.5" opacity="0.7" stroke-linecap="round"/>
  `,
  cherry: `
    <path d="M84 148 Q98 92 132 58 M156 154 Q146 98 132 58" fill="none" stroke="#5A7D52" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M132 58 Q166 46 174 68 Q152 80 132 58 Z" fill="#77AA71" stroke="#395736" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="84" cy="162" r="34" fill="#D25252" stroke="#592222" stroke-width="4.5"/>
    <circle cx="154" cy="168" r="34" fill="#C44448" stroke="#592222" stroke-width="4.5"/>
    <circle cx="72" cy="150" r="8" fill="#F5A6A6" opacity="0.7" stroke="none"/>
    <circle cx="142" cy="156" r="8" fill="#F5A6A6" opacity="0.7" stroke="none"/>
  `,

  // === TRANSPORT (مواصلات) ===
  train: `
    <line x1="30" y1="196" x2="210" y2="196" stroke="#7A6C5D" stroke-width="5" stroke-linecap="round"/>
    <circle cx="72" cy="54" r="10" fill="#E6EEF2" stroke="#859AA6" stroke-width="3"/>
    <circle cx="90" cy="40" r="14" fill="#E6EEF2" stroke="#859AA6" stroke-width="3"/>
    <rect x="64" y="66" width="22" height="34" rx="4" fill="#59524C" stroke="#36312D" stroke-width="4"/>
    <rect x="128" y="68" width="66" height="92" rx="10" fill="#CE7559" stroke="#573227" stroke-width="4.5"/>
    <rect x="142" y="84" width="38" height="32" rx="6" fill="#DCEEF7" stroke="#47606E" stroke-width="3.5"/>
    <rect x="52" y="96" width="84" height="64" rx="12" fill="#6F9A7C" stroke="#354F3D" stroke-width="4.5"/>
    <polygon points="36,160 54,132 54,160" fill="#E8B857" stroke="#5C4924" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="76" cy="172" r="19" fill="#544D47" stroke="#332E2A" stroke-width="4.5"/>
    <circle cx="76" cy="172" r="7" fill="#F2CA6B" stroke="none"/>
    <circle cx="122" cy="172" r="19" fill="#544D47" stroke="#332E2A" stroke-width="4.5"/>
    <circle cx="122" cy="172" r="7" fill="#F2CA6B" stroke="none"/>
    <circle cx="168" cy="172" r="22" fill="#544D47" stroke="#332E2A" stroke-width="4.5"/>
    <circle cx="168" cy="172" r="8" fill="#F2CA6B" stroke="none"/>
  `,
  bus: `
    <rect x="34" y="82" width="172" height="90" rx="20" fill="#F2C65A" stroke="#634E1F" stroke-width="4.5"/>
    <rect x="48" y="98" width="34" height="32" rx="7" fill="#E3F2F8" stroke="#4A626E" stroke-width="3.5"/>
    <rect x="92" y="98" width="34" height="32" rx="7" fill="#E3F2F8" stroke="#4A626E" stroke-width="3.5"/>
    <rect x="136" y="98" width="34" height="32" rx="7" fill="#E3F2F8" stroke="#4A626E" stroke-width="3.5"/>
    <rect x="178" y="98" width="18" height="58" rx="6" fill="#DCEEF5" stroke="#4A626E" stroke-width="3.5"/>
    <line x1="36" y1="146" x2="174" y2="146" stroke="#CE7559" stroke-width="8"/>
    <circle cx="74" cy="174" r="20" fill="#524C46" stroke="#332E2A" stroke-width="4.5"/>
    <circle cx="74" cy="174" r="8" fill="#EDE4D2" stroke="none"/>
    <circle cx="158" cy="174" r="20" fill="#524C46" stroke="#332E2A" stroke-width="4.5"/>
    <circle cx="158" cy="174" r="8" fill="#EDE4D2" stroke="none"/>
  `,
  bicycle: `
    <circle cx="68" cy="158" r="32" fill="none" stroke="#4F4944" stroke-width="6"/>
    <circle cx="172" cy="158" r="32" fill="none" stroke="#4F4944" stroke-width="6"/>
    <circle cx="68" cy="158" r="7" fill="#CE7353" class="keep-dot"/>
    <circle cx="172" cy="158" r="7" fill="#CE7353" class="keep-dot"/>
    <path d="M68 158 L108 112 H152 L172 158 M108 112 L116 158 H68 M152 112 L116 158"
          fill="none" stroke="#CE7353" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M98 96 H120 M148 92 H166 Q174 92 174 100" fill="none" stroke="#4F4944" stroke-width="6" stroke-linecap="round"/>
    <line x1="108" y1="112" x2="108" y2="96" stroke="#4F4944" stroke-width="5"/>
    <line x1="152" y1="112" x2="152" y2="92" stroke="#4F4944" stroke-width="5"/>
  `,
  helicopter: `
    <line x1="54" y1="62" x2="186" y2="62" stroke="#4E5961" stroke-width="6" stroke-linecap="round"/>
    <line x1="120" y1="62" x2="120" y2="88" stroke="#4E5961" stroke-width="6"/>
    <path d="M156 124 H202 L210 104" fill="none" stroke="#6E997B" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M156 124 H202 L210 104" fill="none" stroke="#36503E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="208" cy="102" r="10" fill="none" stroke="#4E5961" stroke-width="3.5"/>
    <ellipse cx="114" cy="126" rx="56" ry="38" fill="#76A485" stroke="#354F3D" stroke-width="4.5"/>
    <path d="M64 126 C64 98 90 92 116 92 V132 H64 Z" fill="#DDF0F7" stroke="#354F3D" stroke-width="4" stroke-linejoin="round"/>
    <path d="M80 164 V182 M144 164 V182 M60 182 H166" fill="none" stroke="#4E5961" stroke-width="5.5" stroke-linecap="round"/>
  `,

  // === GALAXY & SPACE (الفضاء والمجرة) ===
  earth: `
    <defs>
      <radialGradient id="g-earth" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stop-color="#85C1DF"/>
        <stop offset="100%" stop-color="#4A86AD"/>
      </radialGradient>
    </defs>
    <circle cx="120" cy="120" r="70" fill="url(#g-earth)" stroke="#32556E" stroke-width="4.5"/>
    <path d="M74 88 Q94 74 114 88 Q126 102 108 118 Q88 124 72 110 Z" fill="#7FB17B" stroke="#3D613A" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M132 104 Q162 94 176 120 Q174 152 146 164 Q124 154 128 128 Z" fill="#7FB17B" stroke="#3D613A" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M76 146 Q96 140 106 160 Q98 176 78 168 Z" fill="#89BA85" stroke="#3D613A" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M70 98 Q88 92 104 98" fill="none" stroke="#FAF6EE" stroke-width="6" opacity="0.8" stroke-linecap="round"/>
    <path d="M132 142 Q150 136 166 142" fill="none" stroke="#FAF6EE" stroke-width="5.5" opacity="0.75" stroke-linecap="round"/>
    <circle cx="48" cy="54" r="5" fill="#F2CA64" stroke="#7A5B26" stroke-width="2"/>
    <circle cx="196" cy="184" r="4" fill="#F2CA64" stroke="#7A5B26" stroke-width="2"/>
  `,
  saturn: `
    <defs>
      <radialGradient id="g-saturn" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#F6D798"/>
        <stop offset="100%" stop-color="#D49E5A"/>
      </radialGradient>
    </defs>
    <ellipse cx="120" cy="124" rx="94" ry="26" transform="rotate(-18 120 124)" fill="none" stroke="#C98A54" stroke-width="14"/>
    <ellipse cx="120" cy="124" rx="94" ry="26" transform="rotate(-18 120 124)" fill="none" stroke="#6B4A2C" stroke-width="3.5"/>
    <circle cx="120" cy="120" r="48" fill="url(#g-saturn)" stroke="#6B4A2C" stroke-width="4.5"/>
    <path d="M76 108 Q120 96 164 108 M74 130 Q120 120 166 130" fill="none" stroke="#C98A54" stroke-width="5" opacity="0.65"/>
    <path d="M32 152 Q122 148 208 94" fill="none" stroke="#EAB876" stroke-width="10" stroke-linecap="round"/>
    <path d="M32 152 Q122 148 208 94" fill="none" stroke="#6B4A2C" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="52" cy="58" r="5" fill="#F2CA64" stroke="#7A5B26" stroke-width="2"/>
    <circle cx="190" cy="176" r="6" fill="#A5C8DE" stroke="#4D687A" stroke-width="2"/>
  `,
  rocket: `
    <path d="M104 176 Q120 218 136 176 Z" fill="#F3B854" stroke="#7A4C22" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M111 176 Q120 202 129 176 Z" fill="#E36E52" stroke="none"/>
    <path d="M84 140 L54 172 L86 168 Z" fill="#D9735B" stroke="#5C3128" stroke-width="4" stroke-linejoin="round"/>
    <path d="M156 140 L186 172 L154 168 Z" fill="#D9735B" stroke="#5C3128" stroke-width="4" stroke-linejoin="round"/>
    <path d="M120 34 C94 58 84 98 86 168 H154 C156 98 146 58 120 34 Z"
          fill="#FAF4E8" stroke="#4D4842" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M100 66 Q120 56 140 66 L120 34 Z" fill="#D9735B" stroke="#5C3128" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="120" cy="112" r="20" fill="#9BC8DF" stroke="#3E5C6E" stroke-width="4.5"/>
    <circle cx="114" cy="106" r="5" fill="#FFFDF9" stroke="none"/>
    <rect x="98" y="168" width="44" height="10" rx="4" fill="#6E6760" stroke="#3D3834" stroke-width="3"/>
  `,
  astronaut: `
    <rect x="64" y="118" width="112" height="58" rx="22" fill="#DCE5EA" stroke="#4D5B63" stroke-width="4"/>
    <rect x="78" y="130" width="84" height="68" rx="20" fill="#FAF6EE" stroke="#4D5B63" stroke-width="4.5"/>
    <rect x="98" y="148" width="44" height="24" rx="6" fill="#C9D9E2" stroke="#4D5B63" stroke-width="3"/>
    <circle cx="110" cy="160" r="4" fill="#D9735B" stroke="none"/>
    <circle cx="128" cy="160" r="4" fill="#73A86E" stroke="none"/>
    <circle cx="120" cy="86" r="44" fill="#FAF6EE" stroke="#4D5B63" stroke-width="4.5"/>
    <ellipse cx="120" cy="88" rx="30" ry="24" fill="#5D7D94" stroke="#384E5E" stroke-width="4"/>
    <path d="M102 78 Q112 72 126 76" fill="none" stroke="#CBE3F0" stroke-width="5" stroke-linecap="round"/>
    <circle cx="54" cy="60" r="5" fill="#F2CA64" stroke="#7A5B26" stroke-width="2"/>
    <circle cx="188" cy="68" r="4" fill="#F2CA64" stroke="#7A5B26" stroke-width="2"/>
  `,
  galaxy: `
    <defs>
      <radialGradient id="g-gal" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stop-color="#FCE39C"/>
        <stop offset="45%" stop-color="#B090C4"/>
        <stop offset="100%" stop-color="#5B6E94"/>
      </radialGradient>
    </defs>
    <circle cx="120" cy="120" r="74" fill="url(#g-gal)" stroke="#3B4761" stroke-width="4.5"/>
    <path d="M120 120 C142 104 166 112 168 134 C170 158 136 178 98 166 C66 156 58 118 76 88 C94 60 142 54 174 82"
          fill="none" stroke="#FFF4D4" stroke-width="7" opacity="0.85" stroke-linecap="round"/>
    <path d="M120 120 C98 136 74 128 72 106 C70 82 104 62 142 74 C174 84 182 122 164 152"
          fill="none" stroke="#E5D4F5" stroke-width="5.5" opacity="0.8" stroke-linecap="round"/>
    <circle cx="120" cy="120" r="14" fill="#FFF7D6" stroke="#D9A84E" stroke-width="3"/>
    <circle cx="72" cy="70" r="5" fill="#F5D376" stroke="#6E5624" stroke-width="2"/>
    <circle cx="178" cy="166" r="5.5" fill="#F5D376" stroke="#6E5624" stroke-width="2"/>
    <circle cx="176" cy="68" r="4" fill="#FFFDF9" stroke="none"/>
    <circle cx="66" cy="172" r="4" fill="#FFFDF9" stroke="none"/>
  `
};

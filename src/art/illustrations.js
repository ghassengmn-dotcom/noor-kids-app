// ============================================================================
// Bespoke Montessori-style SVG illustrations (240x240 viewBox)
// Designed with warm natural palettes and clean strokes so every illustration
// converts seamlessly into a coloring-book sketch for Rub-to-Reveal mode.
// ============================================================================

import { EXTRA_ART } from './extraIllustrations.js';

export const ART = {
  rabbit: `
    <ellipse cx="94" cy="64" rx="17" ry="44" transform="rotate(-10 94 64)" fill="#F3E6D3" stroke="#5A4B3F" stroke-width="4.5"/>
    <ellipse cx="95" cy="67" rx="8.5" ry="29" transform="rotate(-10 95 67)" fill="#F2B8B5" stroke="none"/>
    <ellipse cx="146" cy="64" rx="17" ry="44" transform="rotate(10 146 64)" fill="#F3E6D3" stroke="#5A4B3F" stroke-width="4.5"/>
    <ellipse cx="145" cy="67" rx="8.5" ry="29" transform="rotate(10 145 67)" fill="#F2B8B5" stroke="none"/>
    <ellipse cx="120" cy="176" rx="52" ry="40" fill="#F3E6D3" stroke="#5A4B3F" stroke-width="4.5"/>
    <ellipse cx="120" cy="182" rx="28" ry="24" fill="#FFF8EE" stroke="none"/>
    <circle cx="120" cy="126" r="46" fill="#F3E6D3" stroke="#5A4B3F" stroke-width="4.5"/>
    <circle cx="88" cy="138" r="9" fill="#F4B6B0" opacity="0.65" stroke="none"/>
    <circle cx="152" cy="138" r="9" fill="#F4B6B0" opacity="0.65" stroke="none"/>
    <circle cx="102" cy="120" r="6" fill="#4A3E35" class="keep-dot"/>
    <circle cx="138" cy="120" r="6" fill="#4A3E35" class="keep-dot"/>
    <ellipse cx="120" cy="132" rx="7" ry="5" fill="#E38B87" stroke="#5A4B3F" stroke-width="2.5"/>
    <path d="M111 142 Q120 150 129 142" fill="none" stroke="#5A4B3F" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M62 128 L84 132 M60 140 L84 138 M178 128 L156 132 M180 140 L156 138" fill="none" stroke="#7A6B5E" stroke-width="2.6" stroke-linecap="round"/>
    <ellipse cx="90" cy="208" rx="16" ry="11" fill="#E9D6BE" stroke="#5A4B3F" stroke-width="4"/>
    <ellipse cx="150" cy="208" rx="16" ry="11" fill="#E9D6BE" stroke="#5A4B3F" stroke-width="4"/>
  `,
  duck: `
    <path d="M40 192 Q68 182 96 192 T152 192 T204 192" fill="none" stroke="#89B9D4" stroke-width="6" stroke-linecap="round"/>
    <path d="M62 146 C62 114 96 112 132 120 C166 126 184 114 190 104 C194 132 182 180 124 182 C78 184 62 168 62 146 Z"
          fill="#F3D26B" stroke="#615030" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="94" cy="96" r="36" fill="#F3D26B" stroke="#615030" stroke-width="4.5"/>
    <path d="M90 60 Q94 46 104 54 Q102 60 98 62" fill="#F3D26B" stroke="#615030" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M60 98 Q40 102 44 112 Q54 118 68 112 Z" fill="#E5954F" stroke="#615030" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="84" cy="90" r="5.5" fill="#473A23" class="keep-dot"/>
    <circle cx="97" cy="104" r="7.5" fill="#EDA68F" opacity="0.6" stroke="none"/>
    <path d="M114 140 Q146 136 156 154 Q138 168 114 158 Z" fill="#E8BE4D" stroke="#615030" stroke-width="4" stroke-linejoin="round"/>
  `,
  apple: `
    <path d="M120 74 Q122 48 134 42" fill="none" stroke="#7A563E" stroke-width="7" stroke-linecap="round"/>
    <path d="M126 62 Q158 40 166 64 Q146 78 126 62 Z" fill="#7FAF7A" stroke="#425C3F" stroke-width="4" stroke-linejoin="round"/>
    <path d="M120 82 C96 66 56 80 56 126 C56 176 92 204 120 196 C148 204 184 176 184 126 C184 80 144 66 120 82 Z"
          fill="#D96B5B" stroke="#5E352E" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M84 102 Q74 120 80 144" fill="none" stroke="#F4B2A6" stroke-width="7" stroke-linecap="round"/>
  `,
  fox: `
    <path d="M158 182 Q204 176 202 132 Q188 124 176 144 Q168 158 152 168 Z" fill="#DE8352" stroke="#5A3A28" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M188 136 Q202 130 202 146 Q190 152 184 144 Z" fill="#FFF7EB" stroke="none"/>
    <ellipse cx="118" cy="176" rx="44" ry="34" fill="#DE8352" stroke="#5A3A28" stroke-width="4.5"/>
    <ellipse cx="118" cy="182" rx="22" ry="22" fill="#FFF7EB" stroke="none"/>
    <polygon points="78,92 66,46 108,74" fill="#DE8352" stroke="#5A3A28" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="158,92 170,46 128,74" fill="#DE8352" stroke="#5A3A28" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M68 112 Q118 66 168 112 Q156 154 118 158 Q80 154 68 112 Z" fill="#DE8352" stroke="#5A3A28" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M72 118 Q98 118 118 156 Q84 152 72 118 Z" fill="#FFF7EB" stroke="none"/>
    <path d="M164 118 Q138 118 118 156 Q152 152 164 118 Z" fill="#FFF7EB" stroke="none"/>
    <circle cx="99" cy="112" r="5.5" fill="#3E2D22" class="keep-dot"/>
    <circle cx="137" cy="112" r="5.5" fill="#3E2D22" class="keep-dot"/>
    <circle cx="118" cy="146" r="7" fill="#4A3528" class="keep-dot"/>
  `,
  camel: `
    <rect x="76" y="156" width="14" height="52" rx="7" fill="#D5A66E" stroke="#5E462D" stroke-width="4"/>
    <rect x="106" y="158" width="14" height="50" rx="7" fill="#D5A66E" stroke="#5E462D" stroke-width="4"/>
    <rect x="150" y="156" width="14" height="52" rx="7" fill="#D5A66E" stroke="#5E462D" stroke-width="4"/>
    <path d="M172 138 Q196 146 192 166" fill="none" stroke="#5E462D" stroke-width="4" stroke-linecap="round"/>
    <path d="M68 134 C68 106 94 74 124 76 C152 78 176 112 176 138 C176 162 156 168 122 168 C88 168 68 158 68 134 Z"
          fill="#DFB37B" stroke="#5E462D" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M84 140 Q56 138 56 104 Q56 76 42 74" fill="none" stroke="#DFB37B" stroke-width="24" stroke-linecap="round"/>
    <path d="M84 140 Q56 138 56 104 Q56 76 42 74" fill="none" stroke="#5E462D" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="48" cy="78" rx="22" ry="15" fill="#DFB37B" stroke="#5E462D" stroke-width="4.5"/>
    <circle cx="58" cy="64" r="6" fill="#DFB37B" stroke="#5E462D" stroke-width="3.5"/>
    <circle cx="44" cy="74" r="4" fill="#473521" class="keep-dot"/>
    <path d="M32 82 Q38 87 45 83" fill="none" stroke="#5E462D" stroke-width="3" stroke-linecap="round"/>
  `,
  whale: `
    <path d="M116 58 Q108 38 92 42 M124 58 Q132 38 148 42" fill="none" stroke="#85B8D2" stroke-width="5" stroke-linecap="round"/>
    <path d="M180 132 Q208 116 212 96 Q196 106 184 114 Q196 130 212 142 Q196 144 178 136 Z"
          fill="#7AA8C4" stroke="#3D596B" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M40 134 C40 84 82 68 126 74 C166 80 186 104 186 134 C186 164 158 176 112 176 C68 176 40 162 40 134 Z"
          fill="#85B3CE" stroke="#3D596B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M46 146 Q92 142 132 174 Q74 178 46 146 Z" fill="#EBF4F8" stroke="none"/>
    <circle cx="76" cy="124" r="6" fill="#2E4250" class="keep-dot"/>
    <path d="M44 144 Q62 154 78 146" fill="none" stroke="#3D596B" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M38 194 Q70 184 102 194 T166 194 T206 194" fill="none" stroke="#9AC4DC" stroke-width="5" stroke-linecap="round"/>
  `,
  sheep: `
    <rect x="86" y="168" width="12" height="36" rx="6" fill="#6E5B4E" stroke="#4A3C33" stroke-width="3.5"/>
    <rect x="142" y="168" width="12" height="36" rx="6" fill="#6E5B4E" stroke="#4A3C33" stroke-width="3.5"/>
    <g fill="#F8F3E8" stroke="#5C5248" stroke-width="4.2">
      <circle cx="82" cy="118" r="28"/>
      <circle cx="118" cy="92" r="32"/>
      <circle cx="156" cy="114" r="28"/>
      <circle cx="162" cy="150" r="26"/>
      <circle cx="126" cy="164" r="28"/>
      <circle cx="88" cy="154" r="26"/>
      <circle cx="120" cy="128" r="34" stroke="none"/>
    </g>
    <ellipse cx="64" cy="124" rx="14" ry="8" transform="rotate(-24 64 124)" fill="#D8BCA1" stroke="#5C4D42" stroke-width="3.8"/>
    <ellipse cx="144" cy="124" rx="14" ry="8" transform="rotate(24 144 124)" fill="#D8BCA1" stroke="#5C4D42" stroke-width="3.8"/>
    <ellipse cx="104" cy="134" rx="30" ry="28" fill="#E5CEB8" stroke="#5C4D42" stroke-width="4.2"/>
    <circle cx="94" cy="128" r="4.8" fill="#42362E" class="keep-dot"/>
    <circle cx="114" cy="128" r="4.8" fill="#42362E" class="keep-dot"/>
    <path d="M98 142 Q104 148 110 142" fill="none" stroke="#5C4D42" stroke-width="3" stroke-linecap="round"/>
    <circle cx="104" cy="108" r="12" fill="#F8F3E8" stroke="#5C5248" stroke-width="3.5"/>
  `,
  bear: `
    <circle cx="78" cy="74" r="20" fill="#B98A63" stroke="#543D2C" stroke-width="4.5"/>
    <circle cx="78" cy="74" r="10" fill="#E2C2A3" stroke="none"/>
    <circle cx="162" cy="74" r="20" fill="#B98A63" stroke="#543D2C" stroke-width="4.5"/>
    <circle cx="162" cy="74" r="10" fill="#E2C2A3" stroke="none"/>
    <ellipse cx="120" cy="176" rx="50" ry="40" fill="#B98A63" stroke="#543D2C" stroke-width="4.5"/>
    <ellipse cx="120" cy="180" rx="28" ry="24" fill="#E2C2A3" stroke="none"/>
    <circle cx="120" cy="118" r="48" fill="#C4956E" stroke="#543D2C" stroke-width="4.5"/>
    <ellipse cx="120" cy="134" rx="21" ry="16" fill="#EFE0CE" stroke="none"/>
    <circle cx="102" cy="110" r="5.5" fill="#3D2C20" class="keep-dot"/>
    <circle cx="138" cy="110" r="5.5" fill="#3D2C20" class="keep-dot"/>
    <ellipse cx="120" cy="126" rx="9" ry="6.5" fill="#543D2C" class="keep-dot"/>
    <path d="M112 138 Q120 145 128 138" fill="none" stroke="#543D2C" stroke-width="3.2" stroke-linecap="round"/>
  `,
  corn: `
    <ellipse cx="120" cy="110" rx="34" ry="62" fill="#F2CD63" stroke="#6B5624" stroke-width="4.5"/>
    <path d="M98 76 H142 M92 98 H148 M92 120 H148 M98 142 H142 M108 56 V160 M132 56 V160" fill="none" stroke="#D5A636" stroke-width="2.5"/>
    <path d="M120 198 C84 186 64 148 76 106 C92 128 104 156 120 176 Z" fill="#82AC7A" stroke="#3F5A3B" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M120 198 C156 186 176 148 164 106 C148 128 136 156 120 176 Z" fill="#739E6C" stroke="#3F5A3B" stroke-width="4.2" stroke-linejoin="round"/>
  `,
  pomegranate: `
    <polygon points="104,68 108,46 120,58 132,46 136,68" fill="#C95F58" stroke="#5E2D2A" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="120" cy="132" r="64" fill="#D26962" stroke="#5E2D2A" stroke-width="4.5"/>
    <path d="M84 112 Q74 134 86 156" fill="none" stroke="#F0ABA5" stroke-width="7" stroke-linecap="round"/>
    <circle cx="138" cy="144" r="6" fill="#9E3B36" stroke="none"/>
    <circle cx="150" cy="132" r="5" fill="#9E3B36" stroke="none"/>
    <circle cx="144" cy="158" r="5" fill="#9E3B36" stroke="none"/>
  `,
  giraffe: `
    <rect x="86" y="156" width="12" height="52" rx="6" fill="#ECC570" stroke="#634E29" stroke-width="4"/>
    <rect x="136" y="156" width="12" height="52" rx="6" fill="#ECC570" stroke="#634E29" stroke-width="4"/>
    <ellipse cx="116" cy="152" rx="40" ry="26" fill="#F0CD7C" stroke="#634E29" stroke-width="4.5"/>
    <rect x="114" y="68" width="24" height="74" rx="10" fill="#F0CD7C" stroke="#634E29" stroke-width="4.5"/>
    <path d="M120 56 V40 M136 56 V40" fill="none" stroke="#634E29" stroke-width="4" stroke-linecap="round"/>
    <circle cx="120" cy="38" r="5" fill="#B97B48" class="keep-dot"/>
    <circle cx="136" cy="38" r="5" fill="#B97B48" class="keep-dot"/>
    <ellipse cx="134" cy="68" rx="24" ry="18" fill="#F0CD7C" stroke="#634E29" stroke-width="4.5"/>
    <circle cx="140" cy="64" r="4.5" fill="#4A3A1E" class="keep-dot"/>
    <circle cx="102" cy="148" r="7" fill="#C4834C" stroke="none"/>
    <circle cx="126" cy="154" r="6" fill="#C4834C" stroke="none"/>
    <circle cx="126" cy="108" r="6" fill="#C4834C" stroke="none"/>
    <circle cx="124" cy="128" r="5" fill="#C4834C" stroke="none"/>
  `,
  fish: `
    <circle cx="48" cy="76" r="7" fill="#B8DDF0" stroke="#537B91" stroke-width="3"/>
    <circle cx="38" cy="54" r="5" fill="#B8DDF0" stroke="#537B91" stroke-width="2.5"/>
    <path d="M168 122 L208 86 Q216 122 208 158 Z" fill="#E3906F" stroke="#5C443B" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M104 76 Q128 52 150 82 Z" fill="#E3906F" stroke="#5C443B" stroke-width="4" stroke-linejoin="round"/>
    <path d="M108 164 Q126 186 146 160 Z" fill="#E3906F" stroke="#5C443B" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="116" cy="122" rx="64" ry="44" fill="#F2B28B" stroke="#5C443B" stroke-width="4.5"/>
    <path d="M112 80 Q124 122 112 164" fill="none" stroke="#85B8B4" stroke-width="11" stroke-linecap="round"/>
    <path d="M140 84 Q152 122 140 160" fill="none" stroke="#85B8B4" stroke-width="10" stroke-linecap="round"/>
    <circle cx="80" cy="114" r="7" fill="#3E3531" class="keep-dot"/>
    <path d="M62 134 Q72 142 82 134" fill="none" stroke="#5C443B" stroke-width="3.5" stroke-linecap="round"/>
  `,
  sun: `
    <g stroke="#DF9F42" stroke-width="7" stroke-linecap="round">
      <line x1="120" y1="30" x2="120" y2="52"/>
      <line x1="120" y1="188" x2="120" y2="210"/>
      <line x1="30" y1="120" x2="52" y2="120"/>
      <line x1="188" y1="120" x2="210" y2="120"/>
      <line x1="56" y1="56" x2="72" y2="72"/>
      <line x1="168" y1="168" x2="184" y2="184"/>
      <line x1="184" y1="56" x2="168" y2="72"/>
      <line x1="72" y1="168" x2="56" y2="184"/>
    </g>
    <circle cx="120" cy="120" r="54" fill="#F2C864" stroke="#7A5B26" stroke-width="4.5"/>
    <circle cx="101" cy="112" r="5.5" fill="#59431C" class="keep-dot"/>
    <circle cx="139" cy="112" r="5.5" fill="#59431C" class="keep-dot"/>
    <circle cx="88" cy="126" r="8" fill="#E89C7E" opacity="0.65" stroke="none"/>
    <circle cx="152" cy="126" r="8" fill="#E89C7E" opacity="0.65" stroke="none"/>
    <path d="M104 132 Q120 146 136 132" fill="none" stroke="#59431C" stroke-width="4" stroke-linecap="round"/>
  `,
  falcon: `
    <path d="M52 126 Q86 80 120 112 Q154 80 188 126 Q156 144 120 132 Q84 144 52 126 Z" fill="#9E7C5D" stroke="#4D3B2C" stroke-width="4.5" stroke-linejoin="round"/>
    <ellipse cx="120" cy="142" rx="34" ry="44" fill="#B39171" stroke="#4D3B2C" stroke-width="4.5"/>
    <ellipse cx="120" cy="150" rx="20" ry="26" fill="#F2E6D5" stroke="none"/>
    <circle cx="120" cy="86" r="28" fill="#F5EBDC" stroke="#4D3B2C" stroke-width="4.5"/>
    <circle cx="109" cy="82" r="4.8" fill="#3D2E22" class="keep-dot"/>
    <circle cx="131" cy="82" r="4.8" fill="#3D2E22" class="keep-dot"/>
    <path d="M113 92 Q120 106 127 92 Z" fill="#E3A94B" stroke="#4D3B2C" stroke-width="3" stroke-linejoin="round"/>
    <path d="M106 186 V202 M134 186 V202" fill="none" stroke="#D99C3E" stroke-width="5" stroke-linecap="round"/>
  `,
  frog: `
    <ellipse cx="76" cy="176" rx="24" ry="14" fill="#7DAE73" stroke="#3B5936" stroke-width="4"/>
    <ellipse cx="164" cy="176" rx="24" ry="14" fill="#7DAE73" stroke="#3B5936" stroke-width="4"/>
    <ellipse cx="120" cy="146" rx="60" ry="44" fill="#8CC081" stroke="#3B5936" stroke-width="4.5"/>
    <ellipse cx="120" cy="158" rx="36" ry="24" fill="#E3F0D8" stroke="none"/>
    <circle cx="88" cy="96" r="20" fill="#8CC081" stroke="#3B5936" stroke-width="4.5"/>
    <circle cx="152" cy="96" r="20" fill="#8CC081" stroke="#3B5936" stroke-width="4.5"/>
    <circle cx="88" cy="96" r="10" fill="#FFFDF8" stroke="#3B5936" stroke-width="2.5"/>
    <circle cx="152" cy="96" r="10" fill="#FFFDF8" stroke="#3B5936" stroke-width="2.5"/>
    <circle cx="88" cy="96" r="5" fill="#2E422A" class="keep-dot"/>
    <circle cx="152" cy="96" r="5" fill="#2E422A" class="keep-dot"/>
    <circle cx="76" cy="136" r="8" fill="#EBA69B" opacity="0.6" stroke="none"/>
    <circle cx="164" cy="136" r="8" fill="#EBA69B" opacity="0.6" stroke="none"/>
    <path d="M96 138 Q120 156 144 138" fill="none" stroke="#3B5936" stroke-width="4" stroke-linecap="round"/>
  `,
  plane: `
    <path d="M98 118 L72 64 L96 64 L132 114 Z" fill="#D98364" stroke="#4D4039" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M104 132 L78 182 L102 182 L134 132 Z" fill="#D98364" stroke="#4D4039" stroke-width="4.2" stroke-linejoin="round"/>
    <path d="M52 118 L42 94 L60 94 L72 118 Z" fill="#D98364" stroke="#4D4039" stroke-width="4" stroke-linejoin="round"/>
    <path d="M48 124 C48 110 72 104 128 104 C172 104 198 114 198 124 C198 134 172 144 128 144 C72 144 48 138 48 124 Z"
          fill="#EBF2F5" stroke="#4D5A61" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="152" cy="122" r="7" fill="#89B9D4" stroke="#4D5A61" stroke-width="3"/>
    <circle cx="128" cy="122" r="7" fill="#89B9D4" stroke="#4D5A61" stroke-width="3"/>
    <circle cx="104" cy="122" r="7" fill="#89B9D4" stroke="#4D5A61" stroke-width="3"/>
  `,
  envelope: `
    <rect x="42" y="70" width="156" height="108" rx="14" fill="#F4E7CF" stroke="#5C4E3E" stroke-width="4.5"/>
    <path d="M46 76 L120 132 L194 76" fill="#E8D4B4" stroke="#5C4E3E" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M46 172 L96 126 M194 172 L144 126" fill="none" stroke="#5C4E3E" stroke-width="3.8" stroke-linecap="round"/>
    <circle cx="120" cy="130" r="14" fill="#D9745E" stroke="#5E352E" stroke-width="3.5"/>
  `,
  bird: `
    <path d="M58 142 L38 124 L42 150 Z" fill="#77A7BF" stroke="#3D5563" stroke-width="4" stroke-linejoin="round"/>
    <ellipse cx="118" cy="138" rx="54" ry="40" fill="#88B7CE" stroke="#3D5563" stroke-width="4.5"/>
    <circle cx="152" cy="100" r="30" fill="#88B7CE" stroke="#3D5563" stroke-width="4.5"/>
    <polygon points="178,94 202,102 178,112" fill="#E5A24E" stroke="#5E4624" stroke-width="3.8" stroke-linejoin="round"/>
    <circle cx="160" cy="94" r="5" fill="#2F3F4A" class="keep-dot"/>
    <path d="M94 134 Q124 124 136 148 Q112 162 94 148 Z" fill="#6D9CB4" stroke="#3D5563" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M108 178 V198 M130 178 V198" fill="none" stroke="#C98842" stroke-width="4.5" stroke-linecap="round"/>
  `,
  cloud: `
    <g fill="#E7F0F5" stroke="#5A7282" stroke-width="4.5">
      <circle cx="82" cy="128" r="32"/>
      <circle cx="120" cy="104" r="40"/>
      <circle cx="162" cy="128" r="30"/>
      <rect x="78" y="122" width="84" height="38" stroke="none"/>
    </g>
    <path d="M68 160 H172" fill="none" stroke="#5A7282" stroke-width="4.5" stroke-linecap="round"/>
    <path d="M88 180 L82 194 M120 180 L114 196 M152 180 L146 194" fill="none" stroke="#7AAEC9" stroke-width="5" stroke-linecap="round"/>
  `,
  elephant: `
    <ellipse cx="58" cy="126" rx="34" ry="46" fill="#9BB5C7" stroke="#455561" stroke-width="4.5"/>
    <ellipse cx="60" cy="128" rx="20" ry="30" fill="#E8C3C0" stroke="none"/>
    <ellipse cx="182" cy="126" rx="34" ry="46" fill="#9BB5C7" stroke="#455561" stroke-width="4.5"/>
    <ellipse cx="180" cy="128" rx="20" ry="30" fill="#E8C3C0" stroke="none"/>
    <ellipse cx="120" cy="176" rx="46" ry="34" fill="#9BB5C7" stroke="#455561" stroke-width="4.5"/>
    <circle cx="120" cy="118" r="50" fill="#AAC2D3" stroke="#455561" stroke-width="4.5"/>
    <circle cx="99" cy="110" r="6" fill="#3B4852" class="keep-dot"/>
    <circle cx="141" cy="110" r="6" fill="#3B4852" class="keep-dot"/>
    <circle cx="87" cy="126" r="8" fill="#E8B0AC" opacity="0.65" stroke="none"/>
    <circle cx="153" cy="126" r="8" fill="#E8B0AC" opacity="0.65" stroke="none"/>
    <path d="M107 132 Q107 174 134 176 Q146 176 146 164 Q146 155 136 156 Q128 157 128 145 L133 132"
          fill="#AAC2D3" stroke="#455561" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="94" cy="204" rx="14" ry="10" fill="#89A5B8" stroke="#455561" stroke-width="4"/>
    <ellipse cx="146" cy="204" rx="14" ry="10" fill="#89A5B8" stroke="#455561" stroke-width="4"/>
  `,
  cat: `
    <path d="M168 186 Q205 170 198 134" fill="none" stroke="#E5A97C" stroke-width="14" stroke-linecap="round"/>
    <path d="M168 186 Q205 170 198 134" fill="none" stroke="#5A4639" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="118" cy="176" rx="48" ry="38" fill="#F0C49B" stroke="#5A4639" stroke-width="4.5"/>
    <ellipse cx="118" cy="182" rx="26" ry="22" fill="#FDF3E6" stroke="none"/>
    <polygon points="78,96 72,48 110,74" fill="#F0C49B" stroke="#5A4639" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="82,88 79,61 101,76" fill="#F2B3AE" stroke="none"/>
    <polygon points="158,96 164,48 126,74" fill="#F0C49B" stroke="#5A4639" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="154,88 157,61 135,76" fill="#F2B3AE" stroke="none"/>
    <ellipse cx="118" cy="116" rx="48" ry="42" fill="#F0C49B" stroke="#5A4639" stroke-width="4.5"/>
    <path d="M110 77 V89 M118 75 V90 M126 77 V89" fill="none" stroke="#C98A5B" stroke-width="4" stroke-linecap="round"/>
    <circle cx="99" cy="112" r="6" fill="#4A3B31" class="keep-dot"/>
    <circle cx="137" cy="112" r="6" fill="#4A3B31" class="keep-dot"/>
    <polygon points="112,122 124,122 118,129" fill="#E38984" stroke="#5A4639" stroke-width="2"/>
    <path d="M108 133 Q118 141 128 133" fill="none" stroke="#5A4639" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M58 118 L82 122 M56 130 L82 129 M178 118 L154 122 M180 130 L154 129" fill="none" stroke="#756153" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M90 154 Q118 164 146 154" fill="none" stroke="#6E9E7A" stroke-width="7" stroke-linecap="round"/>
    <circle cx="118" cy="161" r="6" fill="#E8C258" stroke="#5A4639" stroke-width="2.5"/>
  `,
  book: `
    <rect x="40" y="72" width="160" height="114" rx="12" fill="#C97D63" stroke="#5A3A30" stroke-width="4.5"/>
    <path d="M52 66 Q86 58 120 74 V174 Q86 160 52 168 Z" fill="#FFF9EE" stroke="#5A4A3E" stroke-width="4" stroke-linejoin="round"/>
    <path d="M188 66 Q154 58 120 74 V174 Q154 160 188 168 Z" fill="#FAF2E1" stroke="#5A4A3E" stroke-width="4" stroke-linejoin="round"/>
    <path d="M68 94 H104 M68 112 H104 M68 130 H96" fill="none" stroke="#A6998A" stroke-width="4" stroke-linecap="round"/>
    <path d="M136 94 H172 M136 112 H172 M136 130 H164" fill="none" stroke="#A6998A" stroke-width="4" stroke-linecap="round"/>
    <path d="M148 168 V198 L158 190 L168 198 V168 Z" fill="#6F9D7B" stroke="#3D5944" stroke-width="3"/>
  `,
  lemon: `
    <path d="M146 72 Q174 54 182 76 Q162 88 146 72 Z" fill="#7FAF7A" stroke="#425C3F" stroke-width="4" stroke-linejoin="round"/>
    <path d="M52 132 C52 92 90 72 128 74 C166 76 190 98 188 130 C186 164 156 186 116 184 C76 182 52 162 52 132 Z"
          fill="#F5DA6B" stroke="#6E5F24" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M84 102 Q104 90 132 94" fill="none" stroke="#FFF4BE" stroke-width="7" stroke-linecap="round"/>
  `,
  banana: `
    <path d="M62 152 C74 188 134 204 176 158 C196 134 198 92 184 64 L172 58 C174 96 154 134 114 148 C94 154 76 154 62 152 Z"
          fill="#F3D267" stroke="#6B5926" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M174 60 L186 50 L192 58 L184 68 Z" fill="#8C6B48" stroke="#543F2A" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M98 164 Q138 166 168 134" fill="none" stroke="#DFB445" stroke-width="5" stroke-linecap="round"/>
  `,
  star: `
    <path d="M120 42 L143 92 L198 99 L157 136 L168 190 L120 163 L72 190 L83 136 L42 99 L97 92 Z"
          fill="#F3CC66" stroke="#735A24" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="105" cy="116" r="5.5" fill="#523F18" class="keep-dot"/>
    <circle cx="135" cy="116" r="5.5" fill="#523F18" class="keep-dot"/>
    <path d="M108 134 Q120 144 132 134" fill="none" stroke="#523F18" stroke-width="3.8" stroke-linecap="round"/>
  `,
  moon: `
    <path d="M148 56 C100 56 66 94 68 138 C70 178 106 204 148 196 C164 192 176 184 184 174 C150 176 118 156 114 122 C110 92 126 68 148 56 Z"
          fill="#F1D076" stroke="#6E5A2B" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="94" cy="128" r="5" fill="#5A4922" class="keep-dot"/>
    <path d="M98 148 Q108 156 118 148" fill="none" stroke="#5A4922" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M174 72 L179 84 L192 86 L182 94 L185 106 L174 100 L163 106 L166 94 L156 86 L169 84 Z"
          fill="#E7B366" stroke="#6E5A2B" stroke-width="3" stroke-linejoin="round"/>
  `,
  flower: `
    <path d="M120 132 V204" fill="none" stroke="#6C9968" stroke-width="8" stroke-linecap="round"/>
    <path d="M120 176 Q88 164 82 184 Q102 196 120 176 Z" fill="#82B07E" stroke="#3F5C3C" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M120 162 Q152 150 158 170 Q138 182 120 162 Z" fill="#82B07E" stroke="#3F5C3C" stroke-width="3.8" stroke-linejoin="round"/>
    <g fill="#E79B8E" stroke="#633D38" stroke-width="4">
      <circle cx="120" cy="64" r="24"/>
      <circle cx="154" cy="88" r="24"/>
      <circle cx="142" cy="126" r="24"/>
      <circle cx="98" cy="126" r="24"/>
      <circle cx="86" cy="88" r="24"/>
    </g>
    <circle cx="120" cy="98" r="24" fill="#F2CD64" stroke="#6E5623" stroke-width="4"/>
  `,
  hand: `
    <path d="M78 136 V78 A10 10 0 0 1 98 78 V116 V64 A10 10 0 0 1 118 64 V116 V68 A10 10 0 0 1 138 68 V118 V86 A10 10 0 0 1 158 86 V146 C158 178 142 196 116 196 C92 196 76 182 68 158 L54 134 A10 10 0 0 1 70 122 L78 136 Z"
          fill="#F1CFB3" stroke="#61493A" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M98 152 Q118 164 136 152" fill="none" stroke="#C99D7E" stroke-width="3.5" stroke-linecap="round"/>
  `,
  lion: `
    <g fill="#D78946" stroke="#5A4332" stroke-width="4">
      <circle cx="120" cy="56" r="24"/>
      <circle cx="158" cy="68" r="24"/>
      <circle cx="182" cy="102" r="24"/>
      <circle cx="182" cy="142" r="24"/>
      <circle cx="158" cy="176" r="24"/>
      <circle cx="120" cy="188" r="24"/>
      <circle cx="82" cy="176" r="24"/>
      <circle cx="58" cy="142" r="24"/>
      <circle cx="58" cy="102" r="24"/>
      <circle cx="82" cy="68" r="24"/>
    </g>
    <circle cx="82" cy="78" r="16" fill="#EFC26F" stroke="#5A4332" stroke-width="4"/>
    <circle cx="158" cy="78" r="16" fill="#EFC26F" stroke="#5A4332" stroke-width="4"/>
    <circle cx="120" cy="122" r="52" fill="#F2CA78" stroke="#5A4332" stroke-width="4.5"/>
    <ellipse cx="120" cy="142" rx="24" ry="18" fill="#FBE5B5" stroke="none"/>
    <circle cx="101" cy="114" r="6" fill="#4A3B2F" class="keep-dot"/>
    <circle cx="139" cy="114" r="6" fill="#4A3B2F" class="keep-dot"/>
    <circle cx="86" cy="131" r="8" fill="#E69A83" opacity="0.6" stroke="none"/>
    <circle cx="154" cy="131" r="8" fill="#E69A83" opacity="0.6" stroke="none"/>
    <polygon points="110,129 130,129 120,141" fill="#8C4E32" stroke="#5A4332" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M120 141 V148 M110 149 Q120 157 130 149" fill="none" stroke="#5A4332" stroke-width="3.5" stroke-linecap="round"/>
  `,
  butterfly: `
    <ellipse cx="82" cy="96" rx="44" ry="34" transform="rotate(-18 82 96)" fill="#E69A7B" stroke="#5A433B" stroke-width="4.5"/>
    <ellipse cx="158" cy="96" rx="44" ry="34" transform="rotate(18 158 96)" fill="#E69A7B" stroke="#5A433B" stroke-width="4.5"/>
    <ellipse cx="88" cy="150" rx="34" ry="26" transform="rotate(18 88 150)" fill="#F0CA74" stroke="#5A433B" stroke-width="4.5"/>
    <ellipse cx="152" cy="150" rx="34" ry="26" transform="rotate(-18 152 150)" fill="#F0CA74" stroke="#5A433B" stroke-width="4.5"/>
    <circle cx="74" cy="92" r="13" fill="#F7E3B5" stroke="#5A433B" stroke-width="3"/>
    <circle cx="166" cy="92" r="13" fill="#F7E3B5" stroke="#5A433B" stroke-width="3"/>
    <circle cx="84" cy="150" r="9" fill="#9AC09E" stroke="#5A433B" stroke-width="2.5"/>
    <circle cx="156" cy="150" r="9" fill="#9AC09E" stroke="#5A433B" stroke-width="2.5"/>
    <rect x="109" y="76" width="22" height="96" rx="11" fill="#6F574A" stroke="#47372E" stroke-width="4"/>
    <circle cx="120" cy="70" r="14" fill="#6F574A" stroke="#47372E" stroke-width="4"/>
    <path d="M113 58 Q102 36 92 42 M127 58 Q138 36 148 42" fill="none" stroke="#47372E" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="92" cy="42" r="4" fill="#E69A7B" class="keep-dot"/>
    <circle cx="148" cy="42" r="4" fill="#E69A7B" class="keep-dot"/>
  `,
  house: `
    <rect x="150" y="54" width="22" height="44" rx="4" fill="#C97E63" stroke="#5A3F34" stroke-width="4"/>
    <rect x="58" y="114" width="124" height="86" rx="8" fill="#F4E7CE" stroke="#5A493B" stroke-width="4.5"/>
    <polygon points="42,118 120,54 198,118" fill="#D4795E" stroke="#5A3F34" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M102 200 V152 Q102 138 120 138 Q138 138 138 152 V200 Z" fill="#A67C5B" stroke="#5A4130" stroke-width="4"/>
    <circle cx="129" cy="172" r="3.5" fill="#F2D078" class="keep-dot"/>
    <rect x="70" y="136" width="24" height="24" rx="5" fill="#A5CBDF" stroke="#4D6573" stroke-width="3.5"/>
    <rect x="146" y="136" width="24" height="24" rx="5" fill="#A5CBDF" stroke="#4D6573" stroke-width="3.5"/>
  `,
  car: `
    <path d="M62 128 L80 86 Q86 76 100 76 H148 Q162 76 168 88 L184 128 Z"
          fill="#84AEBD" stroke="#3F5660" stroke-width="4.5" stroke-linejoin="round"/>
    <rect x="38" y="124" width="164" height="48" rx="18" fill="#84AEBD" stroke="#3F5660" stroke-width="4.5"/>
    <path d="M86 90 H116 V120 H74 Z" fill="#EDF5F7" stroke="#3F5660" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M126 90 H156 L168 120 H126 Z" fill="#EDF5F7" stroke="#3F5660" stroke-width="3.5" stroke-linejoin="round"/>
    <circle cx="192" cy="144" r="7" fill="#F2CA6B" stroke="#5A4A24" stroke-width="3"/>
    <circle cx="78" cy="174" r="22" fill="#59524C" stroke="#3B3530" stroke-width="4.5"/>
    <circle cx="78" cy="174" r="9" fill="#E6DEC8" stroke="none"/>
    <circle cx="164" cy="174" r="22" fill="#59524C" stroke="#3B3530" stroke-width="4.5"/>
    <circle cx="164" cy="174" r="9" fill="#E6DEC8" stroke="none"/>
  `,
  ball: `
    <circle cx="120" cy="120" r="68" fill="#F2CC6E" stroke="#5C4C38" stroke-width="4.5"/>
    <path d="M120 52 A68 68 0 0 1 188 120 Q150 116 120 120 Q124 86 120 52 Z" fill="#DC8269" stroke="#5C4C38" stroke-width="4"/>
    <path d="M52 120 A68 68 0 0 0 120 188 Q124 152 120 120 Q86 116 52 120 Z" fill="#82AE90" stroke="#5C4C38" stroke-width="4"/>
    <path d="M120 188 A68 68 0 0 0 188 120 Q150 116 120 120 Q124 152 120 188 Z" fill="#82AFC4" stroke="#5C4C38" stroke-width="4"/>
    <circle cx="120" cy="120" r="15" fill="#FFF9EE" stroke="#5C4C38" stroke-width="4"/>
  `,
  tree: `
    <path d="M106 204 L110 132 H130 L134 204 Z" fill="#A67A56" stroke="#543D2C" stroke-width="4.5" stroke-linejoin="round"/>
    <g fill="#7FA97D" stroke="#3E593D" stroke-width="4.5">
      <circle cx="82" cy="118" r="36"/>
      <circle cx="158" cy="118" r="36"/>
      <circle cx="120" cy="82" r="42"/>
      <circle cx="120" cy="118" r="40" stroke="none"/>
    </g>
    <circle cx="94" cy="108" r="8" fill="#D96E5B" stroke="#5E352E" stroke-width="2.5"/>
    <circle cx="144" cy="96" r="8" fill="#D96E5B" stroke="#5E352E" stroke-width="2.5"/>
    <circle cx="122" cy="134" r="8" fill="#D96E5B" stroke="#5E352E" stroke-width="2.5"/>
  `,
  dog: `
    <ellipse cx="66" cy="120" rx="18" ry="36" transform="rotate(14 66 120)" fill="#A97B55" stroke="#4F3926" stroke-width="4.5"/>
    <ellipse cx="174" cy="120" rx="18" ry="36" transform="rotate(-14 174 120)" fill="#A97B55" stroke="#4F3926" stroke-width="4.5"/>
    <ellipse cx="120" cy="176" rx="46" ry="34" fill="#D8AE82" stroke="#4F3926" stroke-width="4.5"/>
    <circle cx="120" cy="116" r="46" fill="#D8AE82" stroke="#4F3926" stroke-width="4.5"/>
    <ellipse cx="120" cy="132" rx="22" ry="16" fill="#F5E7D6" stroke="none"/>
    <circle cx="101" cy="108" r="5.5" fill="#3D2B1D" class="keep-dot"/>
    <circle cx="139" cy="108" r="5.5" fill="#3D2B1D" class="keep-dot"/>
    <ellipse cx="120" cy="124" rx="9" ry="6.5" fill="#4A3424" class="keep-dot"/>
    <path d="M110 136 Q120 144 130 136" fill="none" stroke="#4F3926" stroke-width="3.2" stroke-linecap="round"/>
  `,
  cow: `
    <path d="M84 68 Q72 54 82 48 M156 68 Q168 54 158 48" fill="none" stroke="#B8A389" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="64" cy="96" rx="16" ry="10" transform="rotate(-18 64 96)" fill="#F7F1E5" stroke="#4E453D" stroke-width="4"/>
    <ellipse cx="176" cy="96" rx="16" ry="10" transform="rotate(18 176 96)" fill="#F7F1E5" stroke="#4E453D" stroke-width="4"/>
    <ellipse cx="120" cy="176" rx="50" ry="36" fill="#F7F1E5" stroke="#4E453D" stroke-width="4.5"/>
    <circle cx="96" cy="174" r="14" fill="#63584F" stroke="none"/>
    <circle cx="148" cy="166" r="11" fill="#63584F" stroke="none"/>
    <rect x="76" y="70" width="88" height="84" rx="36" fill="#F7F1E5" stroke="#4E453D" stroke-width="4.5"/>
    <circle cx="98" cy="94" r="13" fill="#63584F" stroke="none"/>
    <ellipse cx="120" cy="134" rx="34" ry="22" fill="#F2C8C2" stroke="#4E453D" stroke-width="4"/>
    <circle cx="102" cy="102" r="5" fill="#362F29" class="keep-dot"/>
    <circle cx="138" cy="102" r="5" fill="#362F29" class="keep-dot"/>
    <circle cx="108" cy="132" r="4" fill="#8C5F59" class="keep-dot"/>
    <circle cx="132" cy="132" r="4" fill="#8C5F59" class="keep-dot"/>
  `,
  bee: `
    <ellipse cx="96" cy="78" rx="22" ry="30" transform="rotate(-22 96 78)" fill="#E6F2F7" stroke="#5A7280" stroke-width="3.8"/>
    <ellipse cx="144" cy="78" rx="22" ry="30" transform="rotate(22 144 78)" fill="#E6F2F7" stroke="#5A7280" stroke-width="3.8"/>
    <ellipse cx="120" cy="136" rx="58" ry="40" fill="#F3CF5D" stroke="#594726" stroke-width="4.5"/>
    <path d="M102 98 V174 M130 97 V175 M154 106 V166" fill="none" stroke="#4F4028" stroke-width="11"/>
    <circle cx="80" cy="128" r="5.5" fill="#3D311E" class="keep-dot"/>
    <path d="M68 144 Q78 152 88 144" fill="none" stroke="#4F4028" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M78 104 Q66 80 54 84" fill="none" stroke="#4F4028" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="54" cy="84" r="4.5" fill="#4F4028" class="keep-dot"/>
  `,
  boat: `
    <path d="M40 192 Q70 182 100 192 T160 192 T208 192" fill="none" stroke="#85B8D4" stroke-width="6" stroke-linecap="round"/>
    <line x1="120" y1="52" x2="120" y2="148" stroke="#6E523B" stroke-width="6" stroke-linecap="round"/>
    <polygon points="124,58 182,132 124,132" fill="#F5E9D3" stroke="#5C4D3D" stroke-width="4" stroke-linejoin="round"/>
    <polygon points="116,74 70,132 116,132" fill="#E39778" stroke="#5C4035" stroke-width="4" stroke-linejoin="round"/>
    <path d="M48 144 H192 L174 178 H66 Z" fill="#7D9FB5" stroke="#3F5563" stroke-width="4.5" stroke-linejoin="round"/>
  `,
  clock: `
    <circle cx="72" cy="64" r="18" fill="#E2A45B" stroke="#5E4629" stroke-width="4"/>
    <circle cx="168" cy="64" r="18" fill="#E2A45B" stroke="#5E4629" stroke-width="4"/>
    <circle cx="120" cy="128" r="64" fill="#E59876" stroke="#5C3D31" stroke-width="4.5"/>
    <circle cx="120" cy="128" r="50" fill="#FFF9EE" stroke="#5C3D31" stroke-width="3.5"/>
    <line x1="120" y1="128" x2="120" y2="92" stroke="#4A3A31" stroke-width="5" stroke-linecap="round"/>
    <line x1="120" y1="128" x2="148" y2="128" stroke="#CE7353" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="120" cy="128" r="6" fill="#4A3A31" class="keep-dot"/>
  `,
  dolphin: `
    <path d="M40 192 Q72 182 104 192 T168 192 T206 192" fill="none" stroke="#8AC0DA" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M108 82 Q122 54 138 82 Z" fill="#79A9C4" stroke="#3C5868" stroke-width="4" stroke-linejoin="round"/>
    <path d="M52 134 C58 84 114 70 158 98 C178 110 186 136 178 156 L198 164 L176 172 C156 154 138 142 104 146 C76 150 60 154 44 146 Q46 138 52 134 Z"
          fill="#87B5CF" stroke="#3C5868" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="80" cy="120" r="5.5" fill="#2E424E" class="keep-dot"/>
    <path d="M52 142 Q66 146 78 140" fill="none" stroke="#3C5868" stroke-width="3.2" stroke-linecap="round"/>
  `,
  hedgehog: `
    <path d="M56 154 C56 96 104 72 152 86 C182 94 196 126 194 156 C174 172 138 176 92 174 Z"
          fill="#9E775A" stroke="#4D392A" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M56 156 C64 118 98 106 122 126 C132 144 126 168 96 172 C74 174 58 166 56 156 Z"
          fill="#EAD4BA" stroke="#4D392A" stroke-width="4.2" stroke-linejoin="round"/>
    <circle cx="54" cy="154" r="7" fill="#4D392A" class="keep-dot"/>
    <circle cx="82" cy="138" r="5" fill="#3D2C20" class="keep-dot"/>
    <path d="M126 106 L142 98 M146 118 L164 112 M156 138 L176 134 M134 144 L152 142" fill="none" stroke="#6E4E37" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="96" cy="180" rx="12" ry="7" fill="#C9A886" stroke="#4D392A" stroke-width="3.5"/>
    <ellipse cx="154" cy="180" rx="12" ry="7" fill="#C9A886" stroke="#4D392A" stroke-width="3.5"/>
  `,
  igloo: `
    <path d="M44 176 A76 76 0 0 1 196 176 Z" fill="#EAF3F7" stroke="#556F7D" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M64 126 H176 M50 152 H190 M120 100 V126 M88 126 V152 M152 126 V152" fill="none" stroke="#A6C1CF" stroke-width="3.2"/>
    <path d="M96 176 V142 A24 24 0 0 1 144 142 V176 Z" fill="#C6DDE8" stroke="#556F7D" stroke-width="4.5"/>
    <path d="M104 176 V146 A16 16 0 0 1 136 146 V176 Z" fill="#5F7C8C" stroke="none"/>
  `,
  jacket: `
    <path d="M84 62 L44 96 L64 120 L80 106 V186 H160 V106 L176 120 L196 96 L156 62 L138 72 H102 Z"
          fill="#DF8E6C" stroke="#5A3A2D" stroke-width="4.5" stroke-linejoin="round"/>
    <line x1="120" y1="72" x2="120" y2="186" stroke="#5A3A2D" stroke-width="4"/>
    <circle cx="106" cy="108" r="4.5" fill="#F5E4C8" class="keep-dot"/>
    <circle cx="106" cy="134" r="4.5" fill="#F5E4C8" class="keep-dot"/>
    <circle cx="106" cy="160" r="4.5" fill="#F5E4C8" class="keep-dot"/>
  `,
  jellyfish: `
    <path d="M64 120 A56 54 0 0 1 176 120 Q148 130 120 120 Q92 130 64 120 Z"
          fill="#DCA3B8" stroke="#5E404C" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M82 126 Q74 156 84 186 M106 126 Q116 158 104 192 M134 126 Q124 158 136 192 M158 126 Q166 156 156 186"
          fill="none" stroke="#C6849C" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="102" cy="96" r="5" fill="#472E38" class="keep-dot"/>
    <circle cx="138" cy="96" r="5" fill="#472E38" class="keep-dot"/>
    <path d="M110 108 Q120 116 130 108" fill="none" stroke="#472E38" stroke-width="3.2" stroke-linecap="round"/>
  `,
  kite: `
    <path d="M120 158 Q138 180 116 196 Q104 206 124 214" fill="none" stroke="#7A6B5C" stroke-width="3.5" stroke-linecap="round"/>
    <polygon points="120,44 176,104 120,164 64,104" fill="#F2C864" stroke="#5C4A2B" stroke-width="4.5" stroke-linejoin="round"/>
    <polygon points="120,44 176,104 120,104" fill="#DC8268" stroke="#5C4A2B" stroke-width="3.5" stroke-linejoin="round"/>
    <polygon points="120,104 64,104 120,164" fill="#82AC8C" stroke="#5C4A2B" stroke-width="3.5" stroke-linejoin="round"/>
  `,
  nose: `
    <path d="M126 58 Q112 108 92 140 Q76 164 102 174 Q124 182 144 168 Q160 156 146 138"
          fill="#F2CFB2" stroke="#634B3B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="110" cy="158" rx="9" ry="5" fill="#C99A7B" stroke="none"/>
    <ellipse cx="136" cy="158" rx="7" ry="4.5" fill="#C99A7B" stroke="none"/>
  `,
  ear: `
    <path d="M138 66 C94 56 68 92 76 134 C82 164 100 188 126 184 C146 180 150 162 140 150"
          fill="#F2CFB2" stroke="#634B3B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M128 90 C102 88 94 114 102 136 C108 150 124 152 126 138"
          fill="none" stroke="#A67D63" stroke-width="4.5" stroke-linecap="round"/>
  `,
  penguin: `
    <ellipse cx="96" cy="196" rx="16" ry="9" fill="#E59B49" stroke="#5C4426" stroke-width="3.8"/>
    <ellipse cx="144" cy="196" rx="16" ry="9" fill="#E59B49" stroke="#5C4426" stroke-width="3.8"/>
    <ellipse cx="120" cy="134" rx="54" ry="62" fill="#4F5A63" stroke="#2F373D" stroke-width="4.5"/>
    <ellipse cx="120" cy="144" rx="36" ry="46" fill="#FAF6EE" stroke="none"/>
    <circle cx="102" cy="102" r="5.5" fill="#22282C" class="keep-dot"/>
    <circle cx="138" cy="102" r="5.5" fill="#22282C" class="keep-dot"/>
    <polygon points="110,114 130,114 120,128" fill="#E59B49" stroke="#5C4426" stroke-width="3" stroke-linejoin="round"/>
  `,
  turtle: `
    <ellipse cx="78" cy="174" rx="14" ry="10" fill="#8BB582" stroke="#3F593A" stroke-width="3.8"/>
    <ellipse cx="144" cy="174" rx="14" ry="10" fill="#8BB582" stroke="#3F593A" stroke-width="3.8"/>
    <circle cx="182" cy="134" r="22" fill="#92BC89" stroke="#3F593A" stroke-width="4.2"/>
    <circle cx="188" cy="128" r="4.5" fill="#2D4029" class="keep-dot"/>
    <path d="M52 160 A60 54 0 0 1 170 160 Z" fill="#6F9A67" stroke="#3F593A" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M84 118 L110 132 L138 118 M110 132 V160" fill="none" stroke="#4D6E47" stroke-width="3.5" stroke-linecap="round"/>
  `,
  umbrella: `
    <path d="M120 66 V186 Q120 202 104 202 Q90 202 90 188" fill="none" stroke="#6E5540" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M46 132 A74 66 0 0 1 194 132 Q169 120 145 132 Q120 120 95 132 Q70 120 46 132 Z"
          fill="#DC8369" stroke="#5C3B31" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M120 66 Q96 96 95 132 M120 66 Q144 96 145 132" fill="none" stroke="#5C3B31" stroke-width="3.2"/>
  `,
  xylophone: `
    <line x1="48" y1="100" x2="192" y2="112" stroke="#7A5A40" stroke-width="8" stroke-linecap="round"/>
    <line x1="48" y1="158" x2="192" y2="146" stroke="#7A5A40" stroke-width="8" stroke-linecap="round"/>
    <rect x="52" y="74" width="22" height="106" rx="8" fill="#D9735B" stroke="#5A372E" stroke-width="3.8"/>
    <rect x="82" y="80" width="22" height="94" rx="8" fill="#E8B857" stroke="#5A4A26" stroke-width="3.8"/>
    <rect x="112" y="86" width="22" height="82" rx="8" fill="#7EA97B" stroke="#3C573B" stroke-width="3.8"/>
    <rect x="142" y="92" width="22" height="70" rx="8" fill="#7AA8C4" stroke="#3D5666" stroke-width="3.8"/>
    <rect x="172" y="98" width="20" height="58" rx="8" fill="#A586B0" stroke="#4D3D54" stroke-width="3.8"/>
  `,
  zebra: `
    <rect x="84" y="156" width="12" height="46" rx="6" fill="#FAF6EE" stroke="#443F3B" stroke-width="4"/>
    <rect x="144" y="156" width="12" height="46" rx="6" fill="#FAF6EE" stroke="#443F3B" stroke-width="4"/>
    <ellipse cx="122" cy="144" rx="46" ry="30" fill="#FAF6EE" stroke="#443F3B" stroke-width="4.5"/>
    <path d="M98 118 V168 M116 115 V172 M134 116 V170 M150 122 V164" fill="none" stroke="#443F3B" stroke-width="6" stroke-linecap="round"/>
    <rect x="68" y="82" width="24" height="56" rx="10" transform="rotate(-14 68 82)" fill="#FAF6EE" stroke="#443F3B" stroke-width="4.5"/>
    <ellipse cx="66" cy="84" rx="24" ry="18" fill="#FAF6EE" stroke="#443F3B" stroke-width="4.5"/>
    <circle cx="58" cy="80" r="4.5" fill="#2E2A27" class="keep-dot"/>
  `,
  tiger: `
    <circle cx="80" cy="76" r="18" fill="#E59B4E" stroke="#5A3E24" stroke-width="4"/>
    <circle cx="160" cy="76" r="18" fill="#E59B4E" stroke="#5A3E24" stroke-width="4"/>
    <ellipse cx="120" cy="176" rx="48" ry="36" fill="#E8A156" stroke="#5A3E24" stroke-width="4.5"/>
    <circle cx="120" cy="118" r="48" fill="#EAA55A" stroke="#5A3E24" stroke-width="4.5"/>
    <path d="M110 72 V88 M120 70 V90 M130 72 V88 M74 112 H90 M150 112 H166" fill="none" stroke="#4F3620" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="120" cy="134" rx="20" ry="15" fill="#FAF0DE" stroke="none"/>
    <circle cx="101" cy="110" r="5.5" fill="#3B2918" class="keep-dot"/>
    <circle cx="139" cy="110" r="5.5" fill="#3B2918" class="keep-dot"/>
    <polygon points="112,126 128,126 120,134" fill="#6B3F28" stroke="none"/>
    <path d="M111 140 Q120 147 129 140" fill="none" stroke="#4F3620" stroke-width="3.2" stroke-linecap="round"/>
  `,
  ...EXTRA_ART
};

/**
 * Builds a colored SVG string for a letter card or full illustration.
 */
export function buildColorSvg(item, isLetterCard) {
  if (isLetterCard && item.glyph) {
    const artInner = ART[item.art] || '';
    return `
      <svg viewBox="0 0 240 240" class="art-svg" style="width:100%;height:100%;display:block;">
        <circle cx="120" cy="122" r="96" fill="#F2EAD9" opacity="0.55"/>
        <text x="120" y="130" text-anchor="middle" dominant-baseline="central"
              font-size="132" font-weight="800" fill="${item.color || '#CE7353'}"
              stroke="#4B3E34" stroke-width="4" paint-order="stroke"
              style="font-family: 'Geeza Pro', 'Noto Sans Arabic', ui-rounded, system-ui, sans-serif;">${item.glyph}</text>
        <g transform="translate(148, 146) scale(0.36)">
          ${artInner}
        </g>
      </svg>
    `;
  }
  return `
    <svg viewBox="0 0 240 240" class="art-svg" style="width:100%;height:100%;display:block;">
      <circle cx="120" cy="124" r="98" fill="#F2EAD9" opacity="0.52"/>
      ${ART[item.art] || ''}
    </svg>
  `;
}

/**
 * Builds an uncolored coloring-book sketch SVG data URL for Rub-to-Reveal.
 */
export function buildSketchSvgDataUrl(item, isLetterCard, paperHex) {
  let inner = '';
  if (isLetterCard && item.glyph) {
    const artInner = ART[item.art] || '';
    inner = `
      <text x="120" y="130" text-anchor="middle" dominant-baseline="central"
            font-size="132" font-weight="800" fill="${paperHex}"
            stroke="#8F8578" stroke-width="4.5" stroke-dasharray="9 6"
            style="font-family: 'Geeza Pro', 'Noto Sans Arabic', ui-rounded, system-ui, sans-serif;">${item.glyph}</text>
      <g class="sketch-art" transform="translate(148, 146) scale(0.36)">
        ${artInner}
      </g>
    `;
  } else {
    inner = `<g class="sketch-art">${ART[item.art] || ''}</g>`;
  }

  const svgStr = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="480" height="480">
      <style>
        .sketch-art *:not([fill="none"]) {
          fill: ${paperHex} !important;
        }
        .sketch-art [fill="none"] {
          fill: none !important;
        }
        .sketch-art * {
          stroke: #92887B !important;
          stroke-width: 4px !important;
          stroke-linecap: round !important;
          stroke-linejoin: round !important;
        }
        .sketch-art defs, .sketch-art defs * {
          fill: none !important;
          stroke: none !important;
        }
        .sketch-art [stroke="none"] {
          stroke: none !important;
          fill: transparent !important;
        }
        .sketch-art .keep-dot {
          fill: #92887B !important;
          stroke: none !important;
        }
      </style>
      ${inner}
    </svg>
  `.trim();

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
}

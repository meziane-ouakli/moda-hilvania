// Siluetas de las prendas en SVG (lienzo 200 × 240). El color llega en --c.
{
  const C = 'fill="var(--c)"', S = 'fill="#000" fill-opacity=".14"', L = 'fill="#fff" fill-opacity=".2"';
  const T = 'fill="none" stroke="#000" stroke-opacity=".28" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const boton = (x, ys) => ys.map((y) => `<circle cx="${x}" cy="${y}" r="2.8" fill="#000" fill-opacity=".4"/>`).join("");
  const D = {
    vestido: `<path ${C} d="M72 38Q100 78 128 38L138 44Q130 72 131 92Q128 106 134 120L164 220Q100 238 36 220L66 120Q72 106 69 92Q70 72 62 44Z"/>
      <path ${S} d="M66 116h68l2 9H64Z"/><path ${T} d="M82 130 66 222M100 130v98M118 130l16 92"/><path ${L} d="M66 126 36 220q10 3 20 5l22-99Z"/>`,
    americana: `<path ${C} d="M78 36 100 46 122 36 152 50Q164 90 172 158L148 162 142 104 146 206Q100 214 54 206L58 104 52 162 28 158Q36 90 48 50Z"/>
      <path fill="#fff" fill-opacity=".85" d="M84 38 100 46 116 38 100 112Z"/><path ${S} d="M78 36 100 114 90 122 64 74 74 68 66 58ZM122 36 100 114 110 122 136 74 126 68 134 58Z"/>
      <path ${T} d="M100 114v96M66 158h22M112 158h22"/>${boton(106, [128, 146])}`,
    abrigo: `<path ${C} d="M76 34 100 44 124 34 154 48Q166 90 174 156L150 160 144 108 154 226Q100 236 46 226L56 108 50 160 26 156Q34 90 46 48Z"/>
      <path ${S} d="M76 34 100 88 86 98 58 62ZM124 34 100 88 114 98 142 62Z"/><path ${S} d="M55 122h90l1 12H54Z"/>
      <path ${T} d="M100 88v144M62 164l20-4M138 164l-20-4"/>${boton(90, [108, 152, 176])}${boton(110, [108, 152, 176])}`,
    camisa: `<path ${C} d="M78 38 100 48 122 38 150 50 176 146 152 152 140 102 142 206Q122 200 100 210 78 200 58 206L60 102 48 152 24 146 50 50Z"/>
      <path ${L} d="M78 36 100 50 88 68 70 44ZM122 36 100 50 112 68 130 44Z"/><path ${T} d="M78 36 100 50 88 68 70 44M122 36 100 50 112 68 130 44M100 50v158M112 92h20v22h-20Z"/>${boton(100, [82, 108, 134, 160, 186])}`,
    jersey: `<path ${C} d="M76 40Q100 58 124 40L152 52Q172 96 180 152L154 160 142 112 144 204H56L58 112 46 160 20 152Q28 96 48 52Z"/>
      <path ${S} d="M56 190h88v14H56ZM76 40Q100 58 124 40L129 43Q100 70 71 43ZM154 160l26-8-2-10-26 8ZM46 160l-26-8 2-10 26 8Z"/>
      <path ${T} d="M66 104l11 10 12-10 11 10 11-10 12 10 11-10M66 122l11 10 12-10 11 10 11-10 12 10 11-10"/>`,
    pantalon: `<path ${C} d="M64 36h72l6 40 14 152h-46L100 100 90 228H44L58 76Z"/><path ${S} d="M64 36h72l2 13H62Z"/>
      <path ${T} d="M100 49v51M66 58 78 80M134 58l-12 22M74 96l-8 128M126 96l8 128"/><circle cx="100" cy="42" r="3" fill="#fff" fill-opacity=".7"/>`,
    falda: `<path ${C} d="M68 40h64l34 172Q100 228 34 212Z"/><path ${S} d="M68 40h64l3 14H65ZM76 54 58 217l18 3 11-166ZM100 54v168l20-1-9-167ZM124 54l24 162 14-3-28-159Z"/>`,
    bolso: `<path d="M66 104V84a34 34 0 0 1 68 0v20" fill="none" stroke="var(--c)" stroke-width="10"/><path ${C} d="M44 100h112l12 104a10 10 0 0 1-10 11H42a10 10 0 0 1-10-11Z"/>
      <path ${S} d="M44 100h112l5 40Q100 172 39 140Z"/><rect x="90" y="142" width="20" height="24" rx="5" fill="#f3cf6b"/>`,
    bufanda: `<path ${C} d="M62 48Q100 26 138 48 150 72 130 86L142 208H106L98 92Q54 90 62 48Z"/><path ${C} d="M92 84 66 190l-30-9 32-104Z"/>
      <path ${S} d="M62 48Q100 78 138 48 142 62 136 74 100 98 64 72ZM137 160l2 14h-35l-1-14ZM140 184l1 12h-36l-1-12ZM48 143l30 9-4 13-30-9Z"/>
      <path d="M109 208v16M118 208v16M127 208v16M137 208v16M40 182l-5 15M49 185l-5 15M58 188l-5 15" fill="none" stroke="var(--c)" stroke-width="4" stroke-linecap="round"/>`,
  };
  const percha = `<path d="M100 26V18a7 7 0 1 0-7-7" fill="none" stroke="#c9a24a" stroke-width="3.5" stroke-linecap="round"/><path d="M58 47 100 26l42 21" fill="none" stroke="#c9a24a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
  window.PRENDA = {
    dentro: (d) => (d === "bolso" ? "" : percha) + D[d],
    svg: (d, color, alt) => `<svg viewBox="0 0 200 240" role="img" aria-label="${alt}" style="--c:${color}">${window.PRENDA.dentro(d)}</svg>`,
  };
}

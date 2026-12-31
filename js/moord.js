// Moordmysterie. De verhalen staan in moordzaken.js; hier staan de prenten, de puzzel en de schermen.
ART.moord = shape('M30 66 172 44 186 158 44 182z', K, 'transform="translate(6 7)"') + shape('M30 66 172 44 186 158 44 182z', '#fff') + shape('M30 66 172 44 112 118z', '#e4dcff') + shape('M30 66 34 65 112 113 169 44 172 44 112 121z', K)
  + shape('M52 150 92 144 93 152 53 158zM54 164 118 154 119 162 55 172z', K) + '<g transform="translate(0 18) rotate(14 112 100) scale(1 .9)">' + shape('M99 62 126 62 122 142 112 172 103 142z', '#fff') + shape('M112 62 126 62 122 142 112 172z', '#b9b2cf') + shape('M99 62 126 62 122 142 112 172 103 142z', 'none', 'stroke="#15110e" stroke-width="5" stroke-linejoin="round"') + shape('M80 50 146 48 144 64 82 66z', K) + shape('M100 4 124 3 126 50 99 51z', '#e3122c') + shape('M113 4 124 3 126 50 113 50z', '#a50a20') + shape('M99 16 125 15 125 22 99 23zM99 32 126 31 126 38 99 39z', K) + shape('M94 -10 130 -11 127 6 97 7z', K) + '</g>'
  + shape('M94 126 108 118 128 120 140 132 134 148 116 154 98 146z', '#e3122c') + shape('M116 119 128 120 140 132 134 148 116 154z', '#a50a20') + shape('M104 130 116 125 128 131 124 142 110 143z', '#ff5442');
ART['moord-ravenhof'] = shape('M150 -4 118 48 138 46 108 92 176 38 152 42 182 -4z', '#ffd21f') + shape('M0 168 34 148 172 146 200 164 200 204 0 204z', K) + shape('M28 82 60 80 60 160 26 160z', K) + shape('M20 84 44 34 70 82z', K) + shape('M60 104 140 100 142 160 58 160z', '#2b2140') + shape('M52 106 74 76 132 74 150 102z', K) + shape('M138 76 172 74 174 160 136 160z', K) + shape('M130 78 156 24 182 74z', K)
  + shape('M36 96 50 95 50 114 36 115zM150 90 162 89 162 110 150 111zM74 116 86 115 86 132 74 133zM112 114 124 113 124 131 112 132z', '#ffd21f') + shape('M92 160 92 126 100 118 108 126 108 160z', '#e3122c') + shape('M92 160 108 160 128 204 70 204z', '#ffd21f') + shape('M10 60 22 54 30 60 38 52 48 54 34 64 24 66z', K) + shape('M12 128 20 126 22 168 10 168zM2 104 14 122 18 100 24 124 36 108 26 138 10 138z', K);
ART['moord-trein'] = shape('M0 96 46 24 72 62 108 6 150 70 172 42 200 84 200 204 0 204z', '#fff') + shape('M46 24 72 62 60 96 40 78zM108 6 150 70 134 100 116 66 104 74zM172 42 200 84 200 108 176 84z', '#c9bcff') + '<circle cx="26" cy="22" r="13" fill="#ffd21f"/>' + shape('M-6 104 206 92 206 162 -6 168z', K) + shape('M-6 112 206 100 206 106 -6 118z', '#e3122c')
  + shape('M8 124 42 122 42 146 8 148zM54 121 88 119 88 143 54 145zM146 116 180 114 180 138 146 140z', '#ffd21f') + shape('M100 118 134 116 134 141 100 143z', '#fff3b0') + shape('M110 143 109 130 116 122 124 129 125 142z', K) + '<circle cx="117" cy="122" r="6" fill="#15110e"/>' + '<g fill="#15110e"><circle cx="22" cy="172" r="12"/><circle cx="54" cy="170" r="12"/><circle cx="126" cy="167" r="12"/><circle cx="158" cy="165" r="12"/></g>' + shape('M-6 178 40 168 92 180 140 166 206 176 206 206 -6 206z', '#fff') + shape('M92 180 140 166 206 176 206 206 120 206z', '#e4dcff');
ART['moord-kermis'] = shape('M0 204 0 176 96 118 200 74 200 204z', '#2fbf71') + shape('M96 118 200 74 200 204 128 204z', '#0f8f6f') + shape('M46 10 52 34 70 18 62 42 86 42 64 54 78 72 56 62 48 84 42 60 20 70 34 50 12 40 36 38 28 16 44 32z', '#ff5442') + shape('M47 30 52 42 64 44 54 52 48 64 43 52 32 48 42 42z', '#ffd21f') + shape('M160 0 164 12 176 8 168 18 178 26 165 25 162 38 156 26 144 28 153 18 146 8 158 12z', '#fff')
  + '<g transform="translate(120 84) rotate(-24)"><circle cx="5" cy="6" r="42" fill="#15110e"/><circle r="42" fill="#ffd21f"/>' + shape('M0 0 38 -18A42 42 0 0 1 30 30z', '#e0a900') + '<circle cx="-16" cy="-14" r="8" fill="#e0a900"/><circle cx="-10" cy="18" r="6" fill="#e0a900"/><circle cx="12" cy="-22" r="5" fill="#e0a900"/><circle r="42" fill="none" stroke="#e3122c" stroke-width="7"/></g>'
  + shape('M20 204 20 164 40 146 62 162 62 204z', '#fff') + shape('M14 168 40 142 68 166 62 172 40 152 20 174z', '#e3122c') + shape('M34 204 34 180 48 179 48 204z', K);

// Voorwerpen bij de aanwijzingen. Een functie krijgt het kenmerk van de dader, zodat prent en tekst samen kloppen.
ART['moord-kliniek'] = '<circle cx="152" cy="42" r="30" fill="#fff"/>' + shape('M0 176 24 150 178 142 200 170 200 204 0 204z', K) + shape('M34 66 150 58 154 160 34 162z', '#7fd1c4') + shape('M118 60 150 58 154 160 122 161z', '#3f8f86') + shape('M26 58 158 48 160 64 28 72z', K) + shape('M82 14 102 13 103 56 83 57z', K)
  + shape('M46 84 66 83 66 106 46 107zM78 82 98 81 98 104 78 105zM130 80 146 79 146 102 130 103zM46 120 66 119 66 144 46 145z', '#15110e') + shape('M130 116 146 115 146 140 130 141z', '#ffd21f') + shape('M78 118 104 117 104 162 78 162z', '#e3122c') + shape('M88 124 94 124 94 132 102 132 102 138 94 138 94 150 88 150 88 138 80 138 80 132 88 132z', '#fff')
  + '<path d="M0 186C20 176 32 196 52 186S86 176 104 186 140 196 158 186 186 178 204 186" fill="none" stroke="#fff" stroke-width="5"/><path d="M42 95h28M74 93h28M126 91h24M42 132h28" stroke="#7fd1c4" stroke-width="3"/>';
ART['moord-rouwhuis'] = shape('M6 168 194 158 194 204 6 204z', K) + shape('M52 86 146 78 168 100 158 176 40 184 34 108z', K, 'transform="translate(6 6)"') + shape('M52 86 146 78 168 100 158 176 40 184 34 108z', '#8a5a1e') + shape('M34 108 168 100 158 176 40 184z', '#6b4214') + shape('M52 60 138 20 162 40 146 80 52 88z', '#d9963a') + shape('M62 66 134 32 148 46 138 76 62 82z', '#f3e9ff')
  + '<circle cx="80" cy="82" r="15" fill="#f2b48c"/><circle cx="116" cy="78" r="15" fill="#f2b48c"/>' + shape('M64 80 66 66 82 62 96 72 96 78zM100 76 102 62 118 58 132 68 132 74z', K) + shape('M36 106 60 94 142 88 166 100z', '#e3122c') + shape('M60 132 142 126 143 136 61 142z', '#ffd21f')
  + shape('M12 92 26 91 28 168 10 169zM178 82 192 81 194 160 176 161z', '#fff') + shape('M18 88 12 74 20 58 27 76zM184 78 178 64 186 48 193 66z', '#ffd21f');
ART['moord-sekte'] = shape('M66 52 134 46 178 172 24 178z', '#fff3a8') + shape('M0 168 46 132 104 150 158 124 200 150 200 204 0 204z', K) + shape('M58 162 98 108 142 160z', '#fff') + shape('M98 108 142 160 112 161z', '#c9bcff') + shape('M90 162 98 134 108 161z', K)
  + shape('M60 30 74 8 118 4 138 24z', '#7fd1c4') + shape('M100 5 118 4 138 24 112 26z', '#3f8f86') + shape('M22 44 56 28 144 22 180 34 150 54 52 60z', K) + shape('M38 42 58 32 142 26 162 34 144 44 56 50z', '#7a4dff') + '<circle cx="70" cy="40" r="5" fill="#ffd21f"/><circle cx="100" cy="38" r="5" fill="#ffd21f"/><circle cx="130" cy="35" r="5" fill="#ffd21f"/>'
  + [30, 62, 146, 172].map((x, i) => `<circle cx="${x}" cy="${[162, 172, 170, 156][i]}" r="7" fill="#fff"/>` + shape(`M${x - 9} 204 ${x - 5} ${[172, 182, 180, 166][i]} ${x + 6} ${[172, 182, 180, 166][i]} ${x + 10} 204z`, '#fff')).join('');
ART['moord-villa'] = '<circle cx="50" cy="52" r="34" fill="#ffd21f"/>' + shape('M0 158 200 146 200 204 0 204z', K) + shape('M44 84 164 74 168 160 42 166z', '#fff') + shape('M128 77 164 74 168 160 130 162z', '#d8d2cc') + shape('M36 74 172 62 174 80 38 92z', '#ff5fa8') + shape('M58 104 84 102 84 162 58 164z', '#2f6bff') + shape('M94 101 118 99 119 122 94 124zM138 98 156 97 157 119 139 120z', K)
  + shape('M100 58 72 32 78 14 94 12 101 24 112 10 128 14 130 30z', '#e3122c') + shape('M36 34 142 26 142 32 36 40z', K) + shape('M142 18 160 29 143 41z', K) + shape('M176 158 168 96 178 94 190 156z', '#8a5a1e') + shape('M172 98 138 100 150 84 128 78 158 74 160 58 176 76 196 58 192 80 206 88 186 92 196 112 178 100z', '#0f8f6f')
  + shape('M34 178 128 170 146 186 40 194z', '#7fd1c4');
ART['moord-bal'] = '<circle cx="154" cy="40" r="28" fill="#fff"/>' + shape('M0 172 200 160 200 204 0 204z', K) + shape('M30 80 58 78 58 100 78 98 78 60 116 57 118 96 138 94 138 72 168 70 170 168 30 174z', '#2b2140') + shape('M24 82 44 40 64 79zM72 62 96 10 122 58zM132 74 152 34 174 71z', '#e3122c') + shape('M96 10 122 58 104 60zM44 40 64 79 50 80zM152 34 174 71 158 72z', '#a50a20')
  + shape('M40 98 50 97 50 114 40 115zM90 76 104 75 104 94 90 95zM148 90 158 89 158 106 148 107z', '#ffd21f') + shape('M14 130 54 118 98 128 142 114 186 122 178 158 146 172 116 164 102 148 88 166 56 176 24 164z', K) + shape('M22 134 54 124 98 134 142 120 178 127 171 154 146 165 121 158 102 138 84 160 56 169 30 159z', '#ffd21f') + shape('M42 146 60 138 78 146 60 154zM126 140 144 132 162 137 146 147z', K);
const MOORDPRENT = {
  klok: () => '<circle cx="106" cy="112" r="86" fill="#15110e"/><circle cx="98" cy="106" r="86" fill="#fff"/>' + shape('M98 106 98 32A74 74 0 0 1 162 143z', '#ffd21f') + '<circle cx="98" cy="106" r="80" fill="none" stroke="#15110e" stroke-width="12"/>' + shape('M93 112 94 40 102 40 103 112z', K) + shape('M92 102 158 136 152 146 90 112z', '#e3122c') + '<circle cx="98" cy="106" r="9" fill="#15110e"/>',
  blad: () => shape('M40 14 160 6 170 180 150 172 134 188 114 176 96 192 78 180 52 190z', K, 'transform="translate(7 6)"') + shape('M40 14 160 6 170 180 150 172 134 188 114 176 96 192 78 180 52 190z', '#fff') + shape('M60 36 124 32 125 46 61 50z', '#e3122c') + shape('M62 66 146 60 147 70 63 76zM64 90 140 85 141 95 65 100zM66 114 148 108 149 118 67 124zM68 138 116 134 117 144 69 148z', K),
  boek: () => shape('M42 30 150 14 172 166 60 186z', K, 'transform="translate(7 7)"') + shape('M42 30 150 14 172 166 60 186z', '#2b2140') + shape('M42 30 60 27 79 183 60 186z', '#e3122c') + shape('M84 52 140 44 144 76 88 84z', '#fff') + shape('M94 58 132 53 133 60 95 65zM96 70 122 66 123 73 97 77z', K) + shape('M108 104 128 101 131 121 111 124zM112 128 131 126 133 140 114 142z', '#ffd21f'),
  film: () => '<circle cx="106" cy="98" r="78" fill="#15110e"/><circle cx="98" cy="92" r="78" fill="#7fd1c4"/><circle cx="98" cy="92" r="64" fill="none" stroke="#3f8f86" stroke-width="5"/>' + [0, 1, 2, 3, 4].map(i => `<circle cx="${98 + 40 * Math.sin(i * 1.2566)}" cy="${92 - 40 * Math.cos(i * 1.2566)}" r="17" fill="#15110e"/>`).join('') + '<circle cx="98" cy="92" r="8" fill="#15110e"/>' + shape('M96 154 200 138 200 184 100 190z', K) + shape('M106 164 128 161 129 180 107 182zM138 159 160 156 161 177 139 179zM170 155 192 152 193 174 171 176z', '#fff') + shape('M144 163 153 162 156 176 143 177z', '#e3122c'),
  lijst: () => shape('M46 10 158 22 146 190 30 178z', K, 'transform="translate(7 6)"') + shape('M46 10 158 22 146 190 30 178z', '#fff3d6') + shape('M66 34 134 41 133 50 65 43zM62 66 124 72 123 81 61 75zM60 96 132 103 131 112 59 105zM56 126 112 132 111 141 55 135z', K) + shape('M54 62 138 76 137 83 53 69zM50 92 144 107 143 114 49 99z', '#e3122c') + '<path d="M118 148l22 22m2-22l-24 22" stroke="#e3122c" stroke-width="8"/>',
  tekst: () => shape('M14 24 174 8 186 122 104 132 62 178 66 138 24 142z', K, 'transform="translate(7 7)"') + shape('M14 24 174 8 186 122 104 132 62 178 66 138 24 142z', '#fff') + shape('M40 48 150 37 152 50 42 61zM44 74 156 63 157 76 45 87zM47 100 110 94 111 107 48 113z', K) + shape('M30 116 158 22 168 34 40 130z', '#e3122c'),
  ravenhof: {
    wapen: () => shape('M40 204 48 166 154 162 164 204z', K) + shape('M66 168 74 134 128 132 140 166z', '#8a5a1e') + shape('M54 84 60 46 88 26 124 32 144 66 138 112 112 142 82 138 60 112z', '#d9963a') + shape('M124 32 144 66 138 112 112 142 100 140 118 96 110 50z', '#8a5a1e') + shape('M46 62 56 26 86 6 126 10 152 40 146 74 128 50 92 44 66 58z', '#8a5a1e') + shape('M66 78 88 74 86 86 70 88zM106 74 128 78 122 88 108 86z', K) + shape('M92 86 102 86 106 108 90 108z', '#8a5a1e') + shape('M80 120 98 114 116 120 98 125z', K) + '<circle cx="74" cy="152" r="7" fill="#fff"/><circle cx="92" cy="157" r="7" fill="#fff"/><circle cx="111" cy="156" r="7" fill="#fff"/><circle cx="129" cy="150" r="7" fill="#fff"/>',
    0: w => `<g transform="${w === 'rechtshandig' ? 'translate(200 0) scale(-1 1)' : ''}">` + shape('M12 10 178 4 192 204 4 204z', '#d9963a') + shape('M150 5 178 4 192 204 162 204z', '#8a5a1e') + shape('M54 196 50 118 38 74 52 68 68 104 70 38 86 36 90 100 102 28 118 30 112 104 130 46 145 52 128 116 132 126 156 104 166 116 134 160 122 196z', K) + '</g>',
    1: () => shape('M-4 168 204 160 204 204 -4 204z', K) + shape('M20 118 76 92 108 156 52 176z', '#e3122c') + shape('M54 102 76 92 108 156 84 166z', '#a50a20') + shape('M70 86 84 80 118 158 102 164z', '#ff5442') + shape('M96 118 150 126 178 168 90 168z', '#4a2c14') + shape('M98 116 128 60 140 66 120 112 172 72 180 84 128 122 190 118 190 132 110 128z', '#2fbf71') + shape('M128 60 140 66 120 112 108 116zM180 84 128 122 110 126 118 118z', '#0f8f6f'),
    2: () => shape('M0 180 200 172 200 204 0 204z', K) + shape('M22 60 172 48 182 80 26 92z', '#d9963a') + shape('M26 84 182 73 182 80 26 92z', '#8a5a1e') + shape('M34 92 56 90 46 190 20 192z', K) + shape('M144 84 166 82 192 184 166 186z', K) + shape('M48 132 158 124 160 138 47 146z', '#e3122c')
  },
  trein: {
    wapen: () => shape('M14 204 26 176 178 170 190 204z', K) + shape('M58 60 124 54 132 182 66 186z', '#e3122c') + shape('M106 56 124 54 132 182 112 183z', '#a50a20') + shape('M56 20 118 14 124 54 58 60z', '#fff') + shape('M102 16 118 14 124 54 106 56z', '#c9bcff') + shape('M62 100 128 94 130 128 64 134z', '#ffd21f') + shape('M140 116 170 112 174 178 146 180z', '#2f6bff') + shape('M146 96 162 94 164 112 148 114z', K) + shape('M144 134 171 130 173 152 146 155z', '#fff') + shape('M157 134 161 144 156 150 151 145z', K),
    0: w => { const [a, b] = { 'wagon 1': ['#e3122c', '#a50a20'], 'wagon 2': ['#2f6bff', '#1a48bd'], 'wagon 3': ['#ffd21f', '#d9a400'] }[w]; return shape('M24 70 150 34 160 60 176 76 164 92 182 112 178 150 56 184z', K, 'transform="translate(6 7)"') + shape('M24 70 150 34 160 60 176 76 164 92 182 112 178 150 56 184z', a) + shape('M44 172 178 134 178 150 56 184z', b) + shape('M46 84 118 63 121 74 49 95zM54 108 98 95 101 106 57 119z', K) + shape('M122 96 146 89 152 112 128 119z', '#fff'); },
    1: () => shape('M0 184 200 178 200 204 0 204z', K) + shape('M44 62 156 54 142 188 62 192z', '#fff') + shape('M126 56 156 54 142 188 118 189z', '#d8d2cc') + shape('M36 44 162 36 164 58 38 66z', '#e3122c') + shape('M49 96 152 89 148 132 54 138z', '#e3122c') + shape('M124 91 152 89 148 132 122 134z', '#a50a20') + shape('M78 30 70 18 82 8 74 -4 84 -6 94 8 82 18 90 30zM112 28 104 16 116 6 110 -6 120 -6 128 6 116 16 122 27z', '#fff'),
    2: w => shape('M30 0 184 0 190 204 36 204z', '#0f8f6f') + shape('M160 0 184 0 190 204 166 204z', '#0a5e49') + shape('M52 20 144 14 146 78 54 84z', '#ffd21f') + shape('M92 24 122 22 96 74 86 76 104 40 91 41z', K) + shape('M52 116 104 112 105 128 53 132z', '#fff') + shape('M52 116 68 115 70 146 54 148z', '#d8d2cc') + shape('M36 178 189 172 190 204 36 204z', K) + (w === 'sjaal' ? shape('M52 118 84 114 90 150 86 166 80 151 76 170 70 153 65 172 60 155 53 168 54 150z', '#ff5fa8') + shape('M54 128 85 124 87 134 55 138z', '#fff') : '<circle cx="92" cy="190" r="11" fill="#ffd21f"/><circle cx="88" cy="189" r="2.500" fill="#15110e"/><circle cx="96" cy="189" r="2.500" fill="#15110e"/>')
  },
  kermis: {
    wapen: () => '<path d="M-6 60C40 30 60 100 98 76" fill="none" stroke="#d9963a" stroke-width="20"/><path d="M122 92C150 70 170 120 206 96" fill="none" stroke="#d9963a" stroke-width="20"/><path d="M4 48l14 16M26 46l14 18M48 58l12 18M70 70l12 16M134 78l10 18M158 88l8 18M180 94l6 16" stroke="#8a5a1e" stroke-width="5"/>' + shape('M94 66 112 62 104 76 116 82 100 88 92 82z', '#fff') + shape('M84 100 116 94 140 178 126 190 106 180z', '#fff') + shape('M104 96 116 94 140 178 126 190z', '#b9b2cf') + shape('M66 40 98 30 118 92 82 102z', '#e3122c', 'transform="translate(0 4)"') + shape('M84 38 98 30 118 92 100 100z', '#a50a20', 'transform="translate(0 4)"'),
    0: w => shape('M40 172 186 40 192 48 50 182z', K) + '<circle cx="106" cy="110" r="74" fill="#15110e"/><circle cx="98" cy="102" r="74" fill="#ffd21f"/><circle cx="98" cy="102" r="58" fill="#fff"/>' + { kaartclub: shape('M98 54 136 104 128 122 108 118 114 146 82 146 88 118 68 122 60 104z', K), wielerclub: '<circle cx="98" cy="102" r="40" fill="none" stroke="#15110e" stroke-width="10"/><path d="M98 62v80M58 102h80M70 74l56 56M126 74l-56 56" stroke="#15110e" stroke-width="4"/>', fanfare: shape('M54 96 112 92 140 68 144 134 112 110 54 108z', '#e3122c') + shape('M66 84 74 84 74 98 66 98zM80 83 88 83 88 98 80 98zM94 82 102 82 102 98 94 98zM62 108 102 108 98 126 66 126zM70 112 72 120 92 120 94 112z', K, 'fill-rule="evenodd"') }[w],
    1: w => { const [a, b] = w === 'mosterd' ? ['#e0a900', '#a87c00'] : ['#fff3b0', '#e3cf6c']; return shape('M54 8 72 4 78 96 60 98zM84 0 102 0 102 96 86 96zM112 6 130 10 122 98 106 96zM140 18 156 26 138 98 124 96z', '#ffd21f') + shape('M54 8 60 7 66 97 60 98zM84 0 90 0 92 96 86 96zM112 6 118 7 112 97 106 96zM140 18 145 21 130 97 124 96z', '#d9a400') + shape('M30 82 170 76 128 204 78 204z', '#fff') + shape('M140 77 170 76 128 204 106 204z', '#d8d2cc') + shape('M36 82 58 58 82 66 108 50 134 62 158 60 166 80 150 96 146 124 134 126 132 100 104 94 98 112 86 112 84 96 60 98z', a) + shape('M134 62 158 60 166 80 150 96 146 124 134 126 132 100z', b); },
    2: w => shape('M0 204 0 150 80 70 122 70 200 160 200 204z', '#2fbf71') + shape('M74 76 126 76 150 204 32 204z', '#8a5a1e') + shape('M108 76 126 76 150 204 116 204z', '#5f3c10') + (w === 'te voet' ? shape('M88 84 97 83 98 100 90 101zM104 104 114 103 116 122 106 123zM80 126 92 125 93 148 82 149zM106 152 120 151 122 178 108 179z', K) : '<path d="M98 76C90 110 112 130 98 206" fill="none" stroke="#15110e" stroke-width="13"/><path d="M98 76C90 110 112 130 98 206" fill="none" stroke="#8a5a1e" stroke-width="5" stroke-dasharray="6 6"/>') + '<circle cx="106" cy="50" r="30" fill="#15110e"/><circle cx="100" cy="46" r="30" fill="#ffd21f"/><circle cx="92" cy="38" r="6" fill="#d9a400"/><circle cx="108" cy="54" r="5" fill="#d9a400"/>'
  },
  kliniek: {
    wapen: () => shape('M0 150 200 138 200 204 0 204z', '#3f8f86') + shape('M22 128 118 66 134 90 38 152z', K, 'transform="translate(5 7)"') + shape('M22 128 118 66 134 90 38 152z', '#c9d6d8') + shape('M38 126 104 84 108 90 42 132z', '#7d8d92') + shape('M118 66 164 34 190 26 176 56 134 90z', '#fff') + shape('M150 62 190 26 176 56 134 90z', '#c9d6d8') + shape('M168 32 190 26 176 56 160 66z', '#e3122c') + shape('M178 78 188 96 178 106 168 96z', '#e3122c'),
    0: w => shape('M-4 122 128 34 146 60 14 148z', K, 'transform="translate(5 8)"') + shape('M-4 122 128 34 146 60 14 148z', '#c9d6d8') + (w === 'leren handschoenen' ? shape('M40 78 62 50 96 44 126 76 120 124 96 150 88 204 26 204 30 130z', K) + shape('M48 88 66 60 78 64 62 104zM74 82 90 56 102 60 88 100zM98 86 108 68 120 80 112 108z', '#6b4a36') + shape('M30 168 92 164 88 180 28 184z', '#6b4a36') : shape('M54 72 96 50 122 76 118 126 84 146 56 120z', '#e3122c') + '<path d="M66 82C76 62 104 64 110 84M70 98C76 74 100 76 106 102M76 114C80 88 96 90 98 122M86 126C86 112 88 104 88 100" fill="none" stroke="#fff" stroke-width="5"/>'),
    1: w => shape('M20 40 180 28 184 168 24 180z', K, 'transform="translate(6 7)"') + shape('M20 40 180 28 184 168 24 180z', '#fff') + shape('M34 52 168 42 169 60 35 70z', '#3f8f86') + '<circle cx="76" cy="118" r="38" fill="#e3122c"/><circle cx="66" cy="106" r="9" fill="#ff8a8f"/>' + { 'bloedgroep A': shape('M128 152 142 84 158 83 174 148 160 149 157 132 144 133 142 151zM146 120 155 119 151 100z', K, 'fill-rule="evenodd"'), 'bloedgroep B': '<path d="M136 150V86h14a15 15 0 0 1 0 30h-14 18a17 17 0 0 1 0 34z" fill="none" stroke="#15110e" stroke-width="12"/>', 'bloedgroep O': '<ellipse cx="150" cy="117" rx="17" ry="29" fill="none" stroke="#15110e" stroke-width="13"/>' }[w],
    2: w => shape('M-4 74 204 58 204 132 -4 148z', K, 'transform="translate(0 7)"') + shape('M-4 74 204 58 204 132 -4 148z', '#8a5a1e') + shape('M-4 134 204 118 204 132 -4 148z', '#5f3c10') + shape('M58 50 138 44 144 156 64 162zM76 68 80 144 126 140 122 64z', '#c9d6d8', 'fill-rule="evenodd"') + shape('M70 98 156 92 156 102 70 108z', '#fff') + `<path d="M112 100C132 70 150 128 128 146S96 172 122 186 168 160 178 184" fill="none" stroke="#fff" stroke-width="13"/><path d="M112 100C132 70 150 128 128 146S96 172 122 186 168 160 178 184" fill="none" stroke="${w === 'rode wol' ? '#e3122c' : '#15110e'}" stroke-width="7"/>`
  },
  rouwhuis: {
    wapen: () => '<circle cx="104" cy="86" r="66" fill="#15110e"/><circle cx="98" cy="80" r="52" fill="none" stroke="#0f8f6f" stroke-width="28"/>' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${98 + 52 * Math.sin(i * .7854)}" cy="${80 - 52 * Math.cos(i * .7854)}" r="12" fill="#fff"/><circle cx="${98 + 52 * Math.sin(i * .7854)}" cy="${80 - 52 * Math.cos(i * .7854)}" r="4" fill="#ffd21f"/>`).join('') + shape('M86 112 112 110 146 192 122 184 110 200z', '#e3122c') + shape('M84 112 110 112 84 200 70 184 48 192z', '#ff5442') + shape('M80 124 98 126 95 132 78 130zM74 142 92 144 90 150 72 148z', '#ffd21f'),
    0: w => { const [a, b] = w === 'gouden ring' ? ['#ffd21f', '#a87c00'] : ['#dfe6ea', '#7d8d92']; return shape('M30 0 164 0 158 84 200 122 200 204 0 204 0 126 38 88z', '#f2b48c') + shape('M130 0 164 0 158 84 200 122 200 204 158 204 130 90z', '#d18e64') + shape('M34 76 160 64 159 84 36 96z', '#a50a20') + '<circle cx="104" cy="142" r="38" fill="#15110e"/>' + `<circle cx="98" cy="136" r="30" fill="none" stroke="${b}" stroke-width="15"/><circle cx="96" cy="134" r="30" fill="none" stroke="${a}" stroke-width="9"/>` + shape('M82 88 114 86 118 108 98 118 80 108z', a) + shape('M104 86 114 86 118 108 98 118z', b); },
    1: w => shape('M0 172 200 162 200 204 0 204z', K) + { wierook: shape('M66 116 138 112 128 164 80 166z', '#ffd21f') + shape('M112 114 138 112 128 164 108 165z', '#a87c00') + shape('M58 104 146 98 146 114 58 120z', '#ffd21f') + '<path d="M66 106 98 10 138 102" fill="none" stroke="#15110e" stroke-width="5"/>', tabak: shape('M24 128 150 110 154 138 28 156z', '#6b4214') + shape('M58 123 82 120 86 148 62 151z', '#e3122c') + shape('M150 110 172 107 176 135 154 138z', '#ff5442') + shape('M172 107 182 110 184 130 176 135z', '#fff'), lavendel: '<path d="M98 176C92 130 70 100 56 62M100 176C98 120 100 90 100 40M102 176C108 130 132 100 146 62" fill="none" stroke="#0f8f6f" stroke-width="7"/>' + [[56, 62, -20], [100, 40, 0], [146, 62, 20]].map(([x, y, h]) => `<g transform="translate(${x} ${y}) rotate(${h})">` + shape('M0 -30 12 -18 8 -8 15 2 8 12 14 24 0 34 -14 24 -8 12 -15 2 -8 -8 -12 -18z', '#7a4dff') + '</g>').join('') + shape('M82 140 120 138 121 152 83 154z', '#e3122c') }[w] + (w === 'lavendel' ? '' : '<path d="M108 84C88 66 128 54 108 34S126 14 116 -4M160 92C146 76 176 62 160 44" fill="none" stroke="#fff" stroke-width="7"/>'),
    2: w => shape('M0 70 200 40 200 204 0 204z', '#b8b0aa') + shape('M0 70 200 40 200 56 0 86z', '#8a827c') + shape('M8 26 58 14 74 52 56 84 22 90 6 64z', '#2f6bff') + shape('M58 14 74 52 56 84 46 86 50 50z', '#1a48bd') + [0, 1, 2].map(i => `<g transform="translate(${34 + i * 58} ${126 - i * 16})">` + shape('M-10 -20 6 -22 10 0 2 8 -8 6zM-6 12 4 13 3 23 -6 22z', K) + `</g><g transform="translate(${54 + i * 56} ${178 - i * 16})">` + (w === 'mankt' ? shape('M-64 14 -8 -8 6 6 -58 26z', '#6e655f') + '<g transform="rotate(48)">' : '<g>') + shape('M-10 -20 6 -22 10 0 2 8 -8 6zM-6 12 4 13 3 23 -6 22z', K) + '</g></g>').join('')
  },
  sekte: {
    wapen: () => shape('M0 168 200 160 200 204 0 204z', K) + shape('M18 82 180 72 158 176 46 182z', '#ffd21f') + shape('M130 76 180 72 158 176 122 178z', '#d9a400') + shape('M10 70 188 60 190 80 12 92z', '#ffd21f') + shape('M24 74 176 65 168 74 34 82z', '#2f6bff') + '<circle cx="82" cy="50" r="9" fill="none" stroke="#fff" stroke-width="5"/><circle cx="108" cy="34" r="7" fill="none" stroke="#fff" stroke-width="5"/><circle cx="90" cy="16" r="5" fill="none" stroke="#fff" stroke-width="5"/>' + shape('M86 108 98 102 110 106 100 118 112 130 98 142 86 132 92 120z', '#a87c00'),
    0: w => shape('M-4 40 204 20 204 204 -4 204z', '#8a827c') + shape('M-4 104 204 84 204 90 -4 110zM70 30 77 29 88 204 80 204z', '#6e655f') + (w === 'blote voeten' ? shape('M72 98 92 82 122 84 134 104 126 134 128 168 114 186 92 184 82 164 86 132z', '#2f6bff') + [[70, 78, 10], [88, 64, 9], [105, 60, 8], [121, 64, 7], [135, 74, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2f6bff"/>`).join('') : shape('M66 78 84 52 116 50 136 74 130 118 130 164 114 188 90 188 76 166 76 120z', '#2f6bff') + shape('M72 92 132 86 133 98 74 104zM76 140 130 136 130 148 77 152z', '#8a827c') + shape('M94 88 110 87 111 101 95 103zM99 92 99 98 106 97 106 91z', '#fff', 'fill-rule="evenodd"') + shape('M78 60 126 56 128 60 76 64zM76 166 128 162 124 168 80 172z', '#1a48bd')),
    1: w => '<path d="M-4 12C40 60 70 60 84 40M204 6C170 60 134 64 118 40" fill="none" stroke="#a87c00" stroke-width="9" stroke-dasharray="10 5"/><circle cx="107" cy="117" r="70" fill="#15110e"/><circle cx="100" cy="110" r="70" fill="#ffd21f"/><circle cx="100" cy="110" r="56" fill="none" stroke="#d9a400" stroke-width="6"/>' + { Kreeft: shape('M66 104 82 92 118 92 134 104 126 130 100 142 74 130z', '#e3122c') + '<path d="M72 102L58 88M128 102L142 88M70 118L52 122M130 118L148 122M76 130L62 142M124 130L138 142" stroke="#e3122c" stroke-width="7"/>' + shape('M50 92 44 70 58 60 58 74 70 66 70 84zM150 92 156 70 142 60 142 74 130 66 130 84z', '#e3122c') + '<circle cx="90" cy="106" r="5" fill="#15110e"/><circle cx="110" cy="106" r="5" fill="#15110e"/>', Stier: shape('M56 62 62 84 84 84 116 84 138 84 144 62 156 84 144 102 126 106 118 146 100 156 82 146 74 106 56 102 44 84z', K) + shape('M84 128 116 128 112 146 100 151 88 146z', '#d9a400') + '<circle cx="87" cy="108" r="5" fill="#e3122c"/><circle cx="113" cy="108" r="5" fill="#e3122c"/>', Schorpioen: shape('M62 116 82 104 106 108 116 122 104 138 76 138z', K) + '<path d="M108 122C140 130 150 100 134 84S104 74 104 66" fill="none" stroke="#15110e" stroke-width="13" stroke-dasharray="15 3"/>' + shape('M112 70 88 68 98 56 108 54z', '#e3122c') + '<path d="M72 112L54 96L62 82M66 128L50 134L54 148M88 136L84 152M100 134L106 150" fill="none" stroke="#15110e" stroke-width="6"/>' }[w],
    2: w => shape('M-4 104 204 86 204 204 -4 204z', '#2f6bff') + shape('M-4 150 60 144 110 152 204 140 204 152 112 164 60 156 -4 162z', '#7fb0ff') + shape('M-4 62 204 44 204 104 -4 124z', K, 'transform="translate(0 7)"') + shape('M-4 62 204 44 204 104 -4 124z', '#ffd21f') + shape('M-4 108 204 88 204 104 -4 124z', '#d9a400') + (w === 'kaalgeschoren' ? '<ellipse cx="100" cy="76" rx="36" ry="24" fill="#fff" transform="rotate(-6 100 76)"/><ellipse cx="100" cy="76" rx="24" ry="14" fill="none" stroke="#d9a400" stroke-width="4" transform="rotate(-6 100 76)"/>' : '<path d="M126 58C70 70 60 88 92 104S134 140 96 152 58 176 84 200" fill="none" stroke="#fff" stroke-width="13"/><path d="M126 58C70 70 60 88 92 104S134 140 96 152 58 176 84 200" fill="none" stroke="#6b4214" stroke-width="7"/>')
  },
  villa: {
    wapen: () => shape('M22 150 150 138 184 170 176 196 30 204 10 178z', '#e3122c') + shape('M10 178 184 170 176 196 30 204z', '#a50a20') + shape('M28 160 144 44 154 54 38 170z', K, 'transform="translate(5 7)"') + shape('M28 160 144 44 154 54 38 170z', '#ffd21f') + shape('M150 46 128 26 134 8 150 8 158 18 172 14 184 24 184 42 166 58z', '#ffd21f') + shape('M150 46 184 24 184 42 166 58z', '#d9a400') + shape('M20 140 46 112 52 128 40 144zM60 180 86 152 70 146 54 160z', '#fff') + shape('M12 184 24 154 44 174z', '#ffd21f'),
    0: w => shape('M0 176 200 168 200 204 0 204z', K) + shape('M10 78 40 70 46 34 158 26 164 62 194 64 192 172 10 182z', '#fff') + shape('M46 34 158 26 164 62 160 104 44 112 40 70z', '#efe8e2') + shape('M44 112 160 104 162 128 44 138z', '#fff') + shape('M44 136 162 126 162 134 44 144zM160 104 164 62 170 64 168 172 162 172z', '#d8d2cc') + (w === 'bruin uit een flesje' ? shape('M66 58 108 48 134 56 126 68 140 76 104 86 84 80 70 86 76 72z', '#ff8a1e') + shape('M84 62 118 58 104 70 88 70z', '#c95f00') : shape('M78 52 112 46 128 60 120 82 96 88 80 76z', '#f2b48c') + shape('M112 46 128 60 120 82 108 70z', '#e3705a') + shape('M78 52 94 60 80 76z', '#d18e64')),
    1: w => { const [a, b] = { 'roze nagellak': ['#ff5fa8', '#c92f78'], 'gele nagellak': ['#ffd21f', '#d9a400'], 'blauwe nagellak': ['#2f6bff', '#1a48bd'] }[w]; return shape('M8 112 60 86 148 82 194 104 190 164 146 188 54 192 12 170z', '#7a0d1c') + shape('M8 112 60 86 148 82 194 104 150 128 54 134z', '#e3122c') + shape('M92 110 98 106 104 110 98 114z', K) + shape('M68 104 70 56 86 26 112 22 132 50 136 100 120 110 84 112z', '#fff') + shape('M76 98 78 58 91 34 110 31 124 54 127 94 116 101 87 103z', a) + shape('M110 31 124 54 127 94 116 101 112 60z', b) + shape('M86 60 94 44 100 44 93 74z', '#fff'); },
    2: w => shape('M0 166 200 156 200 204 0 204z', K) + shape('M56 70 144 64 134 178 68 182z', '#fff') + shape('M62 104 140 98 133 170 70 174z', '#ff8a1e') + shape('M118 100 140 98 133 170 114 172z', '#c95f00') + (w === 'rookt' ? shape('M70 128 120 104 130 124 80 148z', K) + shape('M76 129 98 119 105 133 83 143z', '#ffd21f') + shape('M98 119 117 110 124 124 105 133z', '#fff') + '<path d="M122 92C100 68 146 54 124 32S134 6 126 -6" fill="none" stroke="#fff" stroke-width="7"/>' : '<circle cx="60" cy="46" r="26" fill="#fff3a8"/><circle cx="98" cy="30" r="30" fill="#fff3a8"/><circle cx="140" cy="44" r="26" fill="#fff3a8"/><circle cx="104" cy="54" r="24" fill="#fff3a8"/>' + shape('M82 40 98 24 120 28 126 44 112 60 92 58z', '#ff8a1e') + shape('M112 24 122 10 136 16 126 28z', '#0f8f6f'))
  },
  bal: {
    wapen: () => shape('M0 170 200 160 200 204 0 204z', K) + shape('M22 66 98 78 176 54 164 112 178 166 100 158 26 180 38 122z', K, 'transform="translate(5 7)"') + shape('M22 66 98 78 176 54 164 112 178 166 100 158 26 180 38 122z', '#7a4dff') + shape('M176 54 164 112 178 166 100 158 140 118z', '#5a2fd6') + shape('M74 104 104 98 118 116 104 134 78 132 64 118z', '#5a2fd6') + shape('M22 66 8 50 14 44 30 60zM176 54 190 36 196 42 182 60zM178 166 194 180 188 188 172 172zM26 180 10 194 6 186 22 172z', '#ffd21f'),
    0: w => { const [a, b] = w === 'gouden masker' ? ['#ffd21f', '#d9a400'] : ['#2b2140', K]; return shape('M150 86 184 10 196 18 178 92z', w === 'gouden masker' ? '#fff' : '#e3122c') + shape('M8 72 54 56 100 72 146 52 192 66 184 116 146 138 118 126 102 104 86 130 54 146 18 124z', '#fff') + shape('M17 78 54 64 100 80 146 60 184 72 177 111 146 129 124 119 103 94 82 122 54 137 25 119z', a) + shape('M100 80 146 60 184 72 177 111 146 129 124 119 103 94z', b) + shape('M36 100 58 86 80 96 60 110zM124 92 146 78 166 84 150 100z', '#ff5fa8') + shape('M30 162 42 158 46 168 34 172zM84 158 94 152 100 162 90 168zM140 160 154 156 156 168 144 170zM112 176 120 172 124 180 116 184zM60 182 70 178 74 186 64 190z', a); },
    1: w => shape('M0 180 200 172 200 204 0 204z', K) + { champagne: shape('M78 14 124 12 116 116 106 124 106 170 128 178 128 186 76 188 76 180 97 172 97 124 86 116z', '#fff') + shape('M82 52 118 50 112 110 90 112z', '#ffd21f') + shape('M106 51 118 50 112 110 104 111z', '#d9a400') + '<circle cx="94" cy="92" r="4" fill="#fff"/><circle cx="102" cy="76" r="4" fill="#fff"/><circle cx="95" cy="62" r="3" fill="#fff"/><circle cx="108" cy="34" r="4" fill="#ffd21f"/>', cognac: shape('M66 48 134 44 152 90 136 132 106 142 106 170 134 178 134 186 68 188 68 180 97 172 97 142 66 134 48 94z', '#fff') + shape('M54 98 148 92 134 126 102 134 70 128z', '#a85a14') + shape('M118 94 148 92 134 126 112 131z', '#6b3508'), absint: shape('M56 40 144 34 126 112 108 126 108 170 132 178 132 186 70 188 70 180 98 172 98 126 78 114z', '#fff') + shape('M68 72 130 68 120 108 84 110z', '#2fbf71') + shape('M112 69 130 68 120 108 106 109z', '#0f8f6f') + shape('M40 32 162 22 163 29 41 39z', '#c9d6d8') + shape('M88 14 108 12 110 27 90 29z', '#fff') }[w],
    2: w => shape('M110 0 146 0 150 204 106 204z', '#8a5a1e') + shape('M134 0 146 0 150 204 138 204z', '#5f3c10') + shape('M100 40 156 36 156 52 100 56zM100 150 158 146 158 162 100 166z', '#d9963a') + shape('M98 98 70 74 64 100 82 118zM158 94 186 70 192 96 174 114z', '#fff') + '<circle cx="128" cy="84" r="19" fill="#f2b48c"/>' + shape('M108 82 112 64 130 58 148 66 149 82 138 74 118 75z', '#ffd21f') + shape('M106 106 150 103 144 144 112 146z', '#f2b48c') + (w === 'cape' ? '<path d="M66 128L98 118M34 132L20 156" stroke="#c9d6d8" stroke-width="6" stroke-dasharray="8 4"/><circle cx="50" cy="130" r="25" fill="#15110e"/><circle cx="47" cy="127" r="24" fill="#dfe6ea"/><circle cx="47" cy="127" r="14" fill="#7d8d92"/>' + shape('M40 120 54 118 56 132 44 136z', '#e3122c') : '<path d="M108 112C70 96 84 146 54 130S16 150 40 164 66 184 34 196" fill="none" stroke="#15110e" stroke-width="14"/><path d="M108 112C70 96 84 146 54 130S16 150 40 164 66 184 34 196" fill="none" stroke="#fff" stroke-width="7"/>' + shape('M26 190 42 186 46 198 30 203z', '#ffd21f'))
  }
};

// ---------- De puzzel ----------
const moordZaak = r => MOORDZAKEN.find(z => z.id === r.zaak);
const moordRol = (r, c) => moordZaak(r).wie10.find(w => w.id === c);
// Per aantal personages: [meeste alibi's, extra alibi's boven de nodige, dingen die niet kloppen (hardop), meeste gesplitste alibi's].
// Zo afgesteld dat een gewone groep iets vaker wint dan verliest. Altijd minstens twee onschuldigen krijgen geen alibi.
const MOORD_MAAT = { 4: [1, 0, 1, 0], 5: [2, 0, 1, 1], 6: [2, 1, 2, 0], 7: [3, 1, 2, 1], 8: [4, 2, 2, 1], 9: [5, 2, 2, 1], 10: [6, 3, 2, 1] };
const moordPast = (z, dader, ids, sporen) => { const w = id => z.wie10.find(o => o.id === id).t; return ids.filter(id => sporen.every(i => w(id)[i] === w(dader)[i])); };
// Iedereen krijgt iets over iemand anders, en nooit over zichzelf.
function moordRuil(ids, niet = {}) { for (;;) { const a = shuffle(ids); if (ids.every((id, i) => a[i] !== id && niet[id] !== a[i])) return Object.fromEntries(ids.map((id, i) => [id, a[i]])); } }
function moordPuzzel(z, k, dader) {
  const anderen = z.wie10.map(w => w.id).filter(id => id !== dader), [max, extra, luid, splits] = MOORD_MAAT[k];
  const kenmerk = (id, i) => z.wie10.find(w => w.id === id).t[i];
  for (;;) {
    const ids = shuffle([dader, ...shuffle(anderen).slice(0, k - 1)]), goed = ids.filter(id => id !== dader);
    // Spoor 1 wordt voorgelezen in bedrijf 2, spoor 2 zit in bedrijf 3 bij een speler. Spoor 3 vindt niemand: daar kan de moordenaar over liegen.
    const volgorde = shuffle([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]).find(([a, b]) => {
      const een = moordPast(z, dader, ids, [a]).length, twee = moordPast(z, dader, ids, [a, b]).length;
      return een >= Math.max(3, k / 2) && een < k && twee >= 2 && twee - 1 <= max;
    });
    if (!volgorde) continue;
    // Bij wie ook spoor 1 en 2 passen, krijgt zeker een alibi. Zo blijft er precies een dader over.
    const [a, b, c] = volgorde, moet = moordPast(z, dader, goed, [a, b]);
    const vrij = shuffle([...moet, ...shuffle(goed.filter(id => !moet.includes(id))).slice(0, Math.min(extra, max - moet.length))]);
    const gaten = shuffle(ids).slice(0, luid), open = shuffle(goed.filter(id => !vrij.includes(id) && !gaten.includes(id)));
    const kaarten = [{ k: 'spoor', i: b }, ...(gaten.includes(dader) ? [] : [{ k: 'gat', c: dader }])];
    const half = Math.min(splits, goed.length - kaarten.length - vrij.length);
    if (half < 0) continue;
    vrij.forEach((id, i) => kaarten.push(...(i < half ? [{ k: 'vrij', c: id, deel: 'a' }, { k: 'vrij', c: id, deel: 'b' }] : [{ k: 'vrij', c: id, deel: 'ab' }])));
    // De overige kaarten gaan over onschuldigen bij wie ook iets niet klopt: zo is zo'n kaart nooit een zeker bewijs.
    while (kaarten.length < goed.length && open.length) kaarten.push({ k: 'gat', c: open.pop() });
    if (kaarten.length < goed.length) continue;
    // Niemand krijgt een kaart over zichzelf, en de moordenaar krijgt een waarschuwing en een vals spoor dat naar een onschuldige wijst.
    let rij, keer = 0; do rij = shuffle(kaarten); while (goed.some((id, i) => rij[i].c === id) && ++keer < 200);
    if (keer === 200) continue;
    const zag = moordRuil(ids), lok = shuffle(moet)[0];
    return { dader, ids, sporen: volgorde, vrij, gezien: zag, roddel: moordRuil(ids, zag), bewijs: { ...Object.fromEntries(goed.map((id, i) => [id, rij[i]])), [dader]: { k: 'pas', i: b, vals: c, w: kenmerk(lok, c), c: lok } },
      open2: [{ k: 'spoor', i: a }, ...gaten.map(id => ({ k: 'gat', c: id }))] };
  }
}

// ---------- Tekst ----------
const moordSpelers = (r, c) => r.cast.find(o => o.c === c).ps;
const moordNamen = (r, c) => esc(list(moordSpelers(r, c).map(nm)));
const moordWie = (r, c) => `<b>${moordRol(r, c).n}</b> (${moordNamen(r, c)})`;
const moordVul = (r, t, c) => t.replace(/\{([xXnN])\}/g, (_, l) => { const s = /x/i.test(l) ? moordWie(r, c) : moordRol(r, c).n; return l === l.toUpperCase() ? s.replace(/^(<b>)?(.)/, (_, b = '', e) => b + e.toUpperCase()) : s; });
const moordSpoor = (r, i) => { const s = moordZaak(r).sporen[i], w = moordRol(r, r.dader).t[i]; return [s.naam, s.w[w], MOORDPRENT[r.zaak][i](w)]; };
const moordKen = (r, c, i) => moordZaak(r).ken[i] + moordRol(r, c).t[i];
const moordKens = (r, c) => cap([0, 1, 2].map(i => moordKen(r, c, i)).join(', '));
const moordTitel = (r, c) => cap(moordRol(r, c).n);
const moordDuo = (r, c) => moordSpelers(r, c).length > 1;
// Een persoonlijke aanwijzing als [titel, tekst, wat je ermee doet]
function moordKaart(r, c, act) {
  const z = moordZaak(r), boef = c === r.dader;
  if (act === 2) { const o = r.roddel[c]; return ['Een roddel', moordVul(r, moordRol(r, o).g, o), boef ? 'Komt goed uit. Begin erover als de vragen te dicht bij jou komen.' : 'Vraag er straks naar, waar iedereen bij is. Een reden is nog geen bewijs.']; }
  const b = r.bewijs[c], o = b.c && moordRol(r, b.c);
  if (b.k === 'pas') return ['Pas op, het wordt heet', `Iemand aan tafel kent een kenmerk van de dader: <b>${moordKen(r, c, b.i)}</b>. Dat ${moordDuo(r, c) ? 'zijn jullie' : 'ben jij'}.</p><p class="mgrootst">Lieg terug. Zeg dat dit op jouw kaart staat: “${z.sporen[b.vals].w[b.w]}”`,
    `Zo kijkt iedereen naar ${moordWie(r, b.c)}. ${r.open2.some(g => g.c === b.c) ? 'Te gewaagd? Stel die speler dan veel vragen.' : `Te gewaagd? Zeg dan dat er iets niet klopt: “${o.h.replace(/“/g, '‘').replace(/”/g, '’')}”`}`];
  if (b.k === 'spoor') return [moordSpoor(r, b.i)[0], moordSpoor(r, b.i)[1], 'Alleen jij weet dit. Vertel het, en kijk in “Wie is wie” bij wie het past.'];
  if (b.k === 'gat') return ['Er klopt iets niet', o.h, 'Alleen jij kreeg dit. Bij wiens verhaal hoort het? Vertel het en vraag door. Verdacht is nog geen bewijs.'];
  if (b.deel === 'a') return ['Een half bewijs', `${o.a} ${z.vrij}`, 'Vertel het en zoek uit wie dat was. Iemand anders heeft de andere helft.'];
  if (b.deel === 'b') return ['Een half bewijs', moordVul(r, o.b, b.c), 'Vertel het. Wat zou het betekenen? Iemand anders heeft de andere helft.'];
  return ['Een alibi', `${o.a} ${moordVul(r, o.b, b.c)}`, `${z.vrij} Vertel dit aan de groep: ${moordWie(r, b.c)} gaat vrijuit.`];
}
// Wat de app hardop laat voorlezen, per bedrijf
function moordFeiten(r, act) {
  const z = moordZaak(r), stuk = c => c.k === 'spoor' ? moordSpoor(r, c.i) : null;
  if (act === 1) return z.feiten.map((f, i) => [...f, [MOORDPRENT.klok, MOORDPRENT[r.zaak].wapen, () => null][i]()]);
  const gaten = r.open2.filter(c => c.k === 'gat').map(c => moordRol(r, c.c).h);
  return act === 2 ? [[...z.twee, MOORDPRENT[z.prent || 'boek']()], stuk(r.open2[0]), [gaten.length > 1 ? 'Twee dingen die niet kloppen' : 'Er klopt iets niet', gaten.join('</p><p>'), MOORDPRENT.tekst()]] : [z.drie];
}
const MOORD_NU = {
  1: ['Vraag door', ['Iedereen zag iets. Vertel wat er op je kaart stond bij “Dit zag je”.', 'Wie gezien is, geeft uitleg of zwijgt. Maar zwijgen valt op.']],
  2: ['Wie had een reden?', ['Iedereen weet nu een roddel. Leg ze een voor een op tafel.', 'Kijk in “Wie is wie” bij wie het spoor past. Een reden alleen is geen bewijs.']],
  3: ['Zoek de moordenaar', ['Vertel om beurt wat er op je nieuwe kaart staat. Tonen mag niet.', 'Botsen er twee kaarten? Dan liegt de moordenaar.', 'Tik in “Wie is wie” weg wie een alibi heeft of niet bij een spoor past.']]
};
const MOORD_VRAGEN = {
  1: ['Wie sprak het laatst met {wie}? En waarover?', 'Wie van jullie kende elkaar al langer? Hoe goed?', 'Wie zag er iets vreemds en heeft nog niets gezegd?'],
  2: ['Wie had de beste reden? Laat die speler eerst antwoorden.', 'Wie vertelde er vanavond al twee keer iets anders?', 'Wie is er opvallend stil? Stel daar nu een vraag aan.', 'Bij wie past het spoor dat jullie net hoorden?', 'Iedereen wijst nu al eens iemand aan, gewoon om te kijken. Leg uit waarom.'],
  3: ['Wie gaat er zeker vrijuit? Zeg ook waarom.', 'Heeft er nog iemand een half bewijs?', 'Loop “Wie is wie” samen af: wie kan het nog zijn, en waarom?', 'Wie vertelde nog niets over de laatste kaart? Waarom niet?', 'Spreken twee kaarten elkaar tegen? Wie van de twee geloven jullie, en waarom?', 'Wie vertelde er iets dat niemand anders kan bevestigen?']
};
// Voor wie wacht terwijl een ander leest: wie de gsm krijgt, leest eerst zo'n zin voor. Eén per personage, dus tien per bedrijf.
const MOORD_TUSSEN = {
  2: ['Wie vertelde tot nu toe het beste verhaal?', 'Wie van jullie kan in het echt het slechtst liegen?', 'Wijs allemaal tegelijk naar wie jullie nu het minst vertrouwen.', 'Wie van jullie lacht altijd op het verkeerde moment?', 'Wat zou je meenemen als je nu meteen moest vluchten?', 'Wie van jullie bewaart een geheim het langst?', 'Wie stelde vanavond nog geen enkele vraag? Doe dat nu.', 'Bij wie zou je je verstoppen als de politie kwam?', 'Wie van jullie zou in het echt een goede speurder zijn?', 'Wat is het kleinste misdrijf dat je ooit pleegde?'],
  3: ['Wie had tot nu toe de beste reden?', 'Welk verhaal klopt er nog altijd niet?', 'Wie werd er zenuwachtig bij de roddels?', 'Wijs allemaal tegelijk naar iemand die het volgens jullie zeker níét was.', 'Wie ontweek vanavond de meeste vragen?', 'Welk spoor hoorden jullie al, en bij wie past het?', 'Wat zou je bestellen als laatste maaltijd voor de gevangenis?', 'Welke vraag heeft nog niemand gesteld?', 'Wie zou je bellen als je maar één telefoontje kreeg?', 'Wie lijkt in het echt het meest op het eigen personage?']
};
function moordTussen(r) {
  const ik = moordDuo(r, r.cast[r.turn].c) ? 'wij lezen' : 'ik lees';
  if (r.act > 1) return `Terwijl ${ik}: ` + MOORD_TUSSEN[r.act][(r.lezer + r.turn) % 10].replace(/^./, l => l.toLowerCase());
  if (!r.turn) return `Terwijl ${ik}: wie van jullie zou een moord het snelst opbiechten?`;
  const v = r.cast[r.turn - 1].c;
  return `Terwijl ${ik}, ondervragen jullie ${moordWie(r, v)}. Eerste vraag: ${moordRol(r, v).q}`;
}
function moordVraag(r) {
  const [soort, x] = r.vragen[r.vraag % r.vragen.length];
  return soort === 'q' ? `Vraag aan ${moordWie(r, x)}: “${moordRol(r, x).q}”` : MOORD_VRAGEN[r.act][x].replace('{wie}', moordZaak(r).wieKort);
}
// Waarom iemand onschuldig is, voor de ontknoping
function moordOnschuld(r, c) {
  const wie = Object.keys(r.bewijs).filter(h => r.bewijs[h].k === 'vrij' && r.bewijs[h].c === c);
  if (wie.length) return `Vrijgesproken door de ${wie.length > 1 ? 'kaarten' : 'kaart'} van ${list(wie.map(h => moordNamen(r, h)))}.`;
  const i = r.sporen.find(i => moordRol(r, c).t[i] !== moordRol(r, r.dader).t[i]);
  return `${cap(moordKen(r, c, i))}, en dat past niet bij het spoor “${moordZaak(r).sporen[i].naam}”.`;
}

// ---------- Bouwstenen voor schermen ----------
const moordFigs = (r, c, boef) => moordSpelers(r, c).map(id => fig(byId(id), boef)).join('');
const moordGroot = (r, c, boef) => moordDuo(r, c) ? `<div class="duo">${moordFigs(r, c, boef)}</div>` : moordFigs(r, c, boef);
const moordLinks = () => link('wieiswie', 'Wie is wie') + LEAVE;
const moordGa = scherm => { S.round.step++; S.screen = scherm; };
const moordLezer = r => S.players[(r.lezer + r.step) % S.players.length];
const moordBlad = (titel, kop, stukken, knop, links = '') => `<div class="stage"><div class="in"><p class="mkop">${kop}</p><h1 class="mh1" tabindex="-1">${titel}</h1></div></div>
<div class="body mblad"><div class="in">${stukken.map(([h, t]) => `<section>${h ? `<h2>${h}</h2>` : ''}${/^<(ul|p)/.test(t) ? t : `<p>${t}</p>`}</section>`).join('')}</div></div>${dock(knop, links)}`;
const moordPas = (r, c, regel, knop, links, taak = '') => {
  const ps = moordSpelers(r, c), n = Math.max(...ps.map(id => longest(nm(id)))) + (ps.length > 1 ? 1 : 0);
  return `<div class="stage solo"><div class="in"><p>${regel}</p><h1 class="fit${ps.length > 1 ? ' mduo' : ''}" style="--n:${n}" tabindex="-1">${ps.map(id => esc(nm(id))).join('<br>&amp; ')}</h1>${ps.length > 1 ? '<p>Jullie spelen samen. Kijk ook samen.</p>' : ''}${taak ? `<p class="mtaak"><b>Lees dit eerst voor:</b> “${taak}”</p>` : ''}${moordGroot(r, c)}</div></div>${dock(knop, links)}`;
};
// De drie bladzijden van de rol, en daarna de kaarten van bedrijf 2 en 3
function moordRolblad(r, c, p, knop, kop, links) {
  const w = moordRol(r, c), z = moordZaak(r), duo = moordDuo(r, c), boef = c === r.dader, jij = duo ? 'jullie' : 'je', deed = duo ? 'deden' : 'deed';
  if (p === 0) {
    const ken = z.ties.filter(([a, b]) => (a === c && r.cast.some(o => o.c === b)) || (b === c && r.cast.some(o => o.c === a))).slice(0, 2);
    return moordBlad(`${duo ? 'Jullie zijn' : 'Jij bent'} ${w.n}`, kop, [['', w.pub], ['Zo herkent men je', moordKens(r, c) + '. Dat geldt voor je personage, niet voor jezelf.'], ['Zo speel je het', w.st + (duo ? ' Jullie vertellen één verhaal, ook als de anderen jullie apart ondervragen. Staat er “je”, dan bedoelen we jullie allebei.' : '')],
      ...(ken.length ? [['Je kent al', ken.map(([a, b, t]) => `${moordVul(r, '{X}', a === c ? b : a)}. ${t}`).join('</p><p>')]] : [])], knop, links);
  }
  if (p === 1) return moordBlad(boef ? (duo ? 'Jullie zijn de moordenaars' : 'Jij bent de moordenaar') : (duo ? 'Jullie zijn onschuldig' : 'Jij bent onschuldig'), kop,
    [[boef ? `Waarom ${jij} het ${deed}` : `Toch ${duo ? 'hadden jullie' : 'had je'} een reden`, w.m], [boef ? `Hoe ${jij} het ${deed}` : `Wat ${jij} echt ${deed}`, boef ? w.d : w.s], ['', boef ? 'Niemand weet dit. Hou het zo.' : `Daarom ${duo ? 'zeggen jullie' : 'zeg je'} liever niet precies waar ${duo ? 'jullie waren' : 'je was'} ${z.uur}.`]], knop, links);
  if (p === 2) return moordBlad(duo ? 'Wat zeggen jullie straks?' : 'Wat zeg je straks?', kop, [[`Dit ${duo ? 'zeggen jullie' : 'zeg je'}`, `“${w.c}”`], [`Dit ${duo ? 'zagen jullie' : 'zag je'}`, moordVul(r, moordRol(r, r.gezien[c]).z, r.gezien[c])],
    boef ? ['Zo lieg je goed', `<ul class="mtips"><li>Iemand zag jou ook: “${moordVul(r, w.z, c).replace(/<\/?b>| \([^)]*\)/g, '').replace(/“/g, '‘').replace(/”/g, '’')}” Bedenk al een uitleg.</li><li>Zit je vast? Beken iets kleiners. Zeg dat ${w.l}.</li><li>Stel evenveel vragen als de anderen.</li></ul>`]
      : ['Zo speel je eerlijk', `<ul class="mtips"><li>Je geheim mag je verzwijgen. Zeg dan: “Dat vertel ik liever niet.”</li><li>Wat je wel vertelt, moet kloppen met je kaart. Alleen de moordenaar mag liegen.</li><li>Kleine details mag je verzinnen, aanwijzingen niet.</li></ul>`]], knop, links);
  const [t, x, doe] = moordKaart(r, c, p - 1);
  return moordBlad(t, kop, [['', `<p class="mgrootst">${x}</p>`], ['Wat doe je ermee?', doe]], knop, links);
}
const moordAantal = () => S.players.length > 10 ? 8 : S.players.length;
const moordKies = (r, aan) => `<ul class="pick mkeus">${r.cast.map(o => `<li><button data-a="pick" data-v="${o.c}" aria-pressed="${aan === o.c}">${o.ps.length > 1 ? `<span class="mpaar">${moordFigs(r, o.c)}</span>` : moordFigs(r, o.c)}${moordTitel(r, o.c)}<small>${moordNamen(r, o.c)}</small></button></li>`).join('')}</ul>`;

GAMES.push({
  id: 'moord', group: 'beleven', name: 'Moordmysterie', min: 4, time: '45 tot 75 minuten',
  pitch: 'Eén van jullie is de moordenaar. Ontdek wie, voor het te laat is.',
  steps: [
    ['Krijg een personage', 'De gsm gaat rond. Je leest in het geheim wie je bent, welke reden je had en wat je liever verzwijgt. Daarna stel je jezelf hardop voor. Eén speler is de moordenaar.'],
    ['Drie bedrijven', 'In elk bedrijf komen er aanwijzingen bij: een deel lees je hardop voor, een deel krijg je alleen. Daarna praten, vragen en verdenken jullie.'],
    ['Zwijgen mag, liegen niet', 'Wie onschuldig is, mag een geheim verzwijgen, maar wat je vertelt, moet kloppen met je kaart. Alleen de moordenaar mag liegen. Je scherm toon je nooit aan een ander.'],
    ['Wat de app voorleest, is waar', 'In “Wie is wie” zie je van elk personage de kenmerken en wat die beweert. Je kunt er verdachten wegtikken.'],
    ['Wijs de moordenaar aan', 'Na het derde bedrijf wijst iedereen tegelijk. Daarna vertelt de app wat er echt gebeurd is.'],
    ['Met 11 of meer', 'Dan spelen sommigen per twee één personage. Je hebt dan samen één kaart en één verhaal.']
  ],
  points: 'Krijgt de moordenaar de meeste vingers, dan wint de groep. Anders wint de moordenaar.',
  defaults: { zaak: '', klok: 0 },
  options: () => choice('Welke zaak?', 'zaak', [['', 'Kies voor ons'], ...MOORDZAKEN.map(z => [z.id, z.kort])], 'De moordenaar is telkens iemand anders, ook in een zaak die je al speelde.')
    + choice('Klok per bedrijf', 'klok', [[0, 'Geen klok'], [6, '6 minuten'], [10, '10 minuten']], 'Praten jullie graag lang? Kies dan een klok.'),
  pointScreen: 'point', accuseScreen: 'stem',
  hide: { mijn: 'mijnpas' },
  nowText: () => S.players.length > 10 ? 'Blijf wijzen. Vingers naar hetzelfde duo tel je samen.' : 'Blijf wijzen en tel de vingers.',
  prop() {
    const r = S.round, eigen = S.screen === 'feit' && moordFeiten(r, r.act)[r.feit][2];
    return S.screen === 'voorstel' ? moordFigs(r, r.cast[r.turn].c) : eigen ? `<svg viewBox="0 0 200 200" aria-hidden="true">${eigen}</svg>` : poster('moord-' + r.zaak);
  },
  start() {
    const id = opt().zaak || fresh(MOORDZAKEN.map(z => z.id)), z = MOORDZAKEN.find(o => o.id === id), k = moordAantal();
    const p = moordPuzzel(z, k, fresh(z.wie10.map(w => w.id), w => id + ':' + w));
    // Meer spelers dan personages: buren aan tafel vormen een duo.
    const maten = shuffle(Array.from({ length: k }, (_, i) => i < S.players.length - k ? 2 : 1)), rij = S.players.map(o => o.id);
    const cast = p.ids.map((c, i) => ({ c, ps: rij.splice(0, maten[i]) }));
    delete p.ids;
    S.round = { zaak: id, ...p, cast, act: 1, step: 0, turn: 0, page: 0, feit: 0, lezer: rnd(S.players.length), weg: [], accused: [], ties: 0, vragen: [], vraag: 0, terug: null, timer: null, om: false };
    S.screen = 'decor';
  },
  timeUp() { S.round.timer = null; S.round.om = true; },
  views: {
    decor() {
      const r = S.round, z = moordZaak(r), lees = `<p class="mkop">${esc(nameOf(moordLezer(r)))}, lees voor</p>`;
      const [t, x] = [[z.name, z.decor], ['Het slachtoffer', z.slacht], ['Een van jullie deed het', `<b>Onschuldig?</b> Je geheim mag je verzwijgen, maar wat je vertelt, is waar.</p><p><b>De moordenaar?</b> Die mag liegen dat het kraakt.</p><p><b>Iedereen:</b> toon je kaart aan niemand. Wat de app hardop laat voorlezen, is altijd waar.${r.cast.some(o => o.ps.length > 1) ? '</p><p>Sommigen spelen per twee één personage.' : ''}`]][r.page];
      return `<div class="stage mverhaal" style="flex:1"><div class="in">${lees}<h1 tabindex="-1">${t}</h1><p>${x}</p></div></div>${dock(go('decor', ['Wat is er gebeurd?', 'De regels', 'Deel de rollen uit'][r.page]), LEAVE)}`;
    },
    pass() {
      const r = S.round, c = r.cast[r.turn].c;
      return moordPas(r, c, r.act === 1 ? 'Geef de gsm aan' : `Bedrijf ${r.act}. Geef de gsm aan`, go('toon', `Toon ${moordDuo(r, c) ? 'onze' : 'mijn'} ${r.act === 1 ? 'rol' : 'aanwijzing'}`), moordLinks(), moordTussen(r));
    },
    card() {
      const r = S.round, c = r.cast[r.turn].c, laatst = r.turn + 1 === r.cast.length, einde = laatst ? 'Verberg: iedereen is klaar' : 'Verberg en geef door';
      return r.act > 1 ? moordRolblad(r, c, r.act + 1, go('klaar', einde), `Alleen voor ${moordNamen(r, c)}`)
        : moordRolblad(r, c, r.page, go('blad', ['Lees verder', 'Lees verder', `Verberg en stel ${moordDuo(r, c) ? 'jullie' : 'je'} voor`][r.page]), `Alleen voor ${moordNamen(r, c)}, blad ${r.page + 1} van 3`);
    },
    bedrijf() {
      const r = S.round;
      return `<div class="stage mverhaal" style="flex:1"><div class="in"><h1 tabindex="-1">Bedrijf ${r.act + 1}: ${r.act === 1 ? 'de roddels' : 'de bewijzen'}</h1><p>${r.act === 1 ? 'Iedereen heeft nu een verhaal. Tijd om te horen wat er níét verteld is.' : 'Dit is het laatste bedrijf. Hierna wijzen jullie iemand aan.</p><p><b>Onschuldig?</b> Hou je aanwijzing straks niet voor jezelf.'}</p><p>De gsm gaat kort rond, en iedereen krijgt in het geheim één nieuwe aanwijzing. Zeg er niets over tot iedereen klaar is.</p></div></div>
${dock(go('begin', `Begin bedrijf ${r.act + 1}`), link('terug', 'Nog even praten') + LEAVE)}`;
    },
    feit() {
      const r = S.round, alles = moordFeiten(r, r.act), [t, x] = alles[r.feit], laatst = r.feit + 1 === alles.length;
      return `<div class="stage mverhaal" style="flex:1"><div class="in"><p class="mkop">Bedrijf ${r.act}. ${esc(nameOf(moordLezer(r)))}, lees voor</p><h1 tabindex="-1">${t}</h1><p>${x}</p></div></div>
${dock(go('feit', laatst ? 'Begin te praten' : 'Volgende aanwijzing'), moordLinks())}`;
    },
    voorstel() {
      const r = S.round, c = r.cast[r.turn].c, w = moordRol(r, c), n = r.cast[r.turn + 1];
      return `<div class="stage mverhaal" style="flex:1"><div class="in"><p class="mkop">${moordNamen(r, c)}, stel ${moordDuo(r, c) ? 'jullie' : 'je'} voor: lees dit hardop</p><h1 tabindex="-1">${moordDuo(r, c) ? 'Wij zijn' : 'Ik ben'} ${w.n}</h1><p>${w.pub}</p><p>Waar ${moordDuo(r, c) ? 'wij waren' : 'ik was'} ${moordZaak(r).uur}? “${w.c}”</p><p class="note">Speeltip: ${w.st[0].toLowerCase() + w.st.slice(1)}</p></div></div>
${dock(go('voorstel', n ? `Geef door aan ${moordNamen(r, n.c)}` : 'Naar de eerste aanwijzingen'), moordLinks())}`;
    },
    play() {
      const r = S.round, [t, doe] = MOORD_NU[r.act];
      return `<div class="stage"><div class="in"><p class="mkop">Bedrijf ${r.act} van 3</p><h1 class="mh1" tabindex="-1">${t}</h1>${r.timer ? `<div class="mklok">${clock()}${link(r.timer.end ? 'pauze' : 'loop', r.timer.end ? 'Pauze' : 'Klok verder')}</div>` : r.om ? '<p><b>De tijd is om.</b> Rond jullie gesprek af.</p>' : ''}
<ul class="mdoe">${doe.map(d => `<li>${d}</li>`).join('')}</ul></div></div>
<div class="body mblad"><div class="in"><section><div class="opts mknop"><button class="opt" data-a="wieiswie">Wie is wie</button><button class="opt" data-a="dossier">Dossier</button><button class="opt" data-a="mijne">Mijn kaart</button></div></section>
<section><h2>Valt het stil?</h2><p class="mvraag">${moordVraag(r)}</p>${link('andere', 'Andere vraag')}</section></div></div>
${dock(go('verder', r.act < 3 ? `Naar bedrijf ${r.act + 1}` : 'Klaar om te wijzen'), LEAVE)}`;
    },
    wie() {
      const r = S.round;
      return `<div class="stage"><div class="in"><h1 class="mh1" tabindex="-1">Wie is wie</h1><p>Tik iemand weg die volgens jullie vrijuit gaat. Tik nog eens om dat terug te draaien.</p></div></div>
<div class="body mblad"><div class="in"><ul class="mwie">${r.cast.map(o => { const w = moordRol(r, o.c); return `<li><button data-a="strike" data-v="${o.c}" aria-pressed="${r.weg.includes(o.c)}"><span class="mgez">${moordFigs(r, o.c)}</span><span><b>${moordTitel(r, o.c)}</b> (${moordNamen(r, o.c)})<span class="mken">${moordKens(r, o.c)}</span><small>“${w.c}”</small></span></button></li>`; }).join('')}</ul></div></div>
${dock(go('terug', 'Terug'))}`;
    },
    dossier() {
      const r = S.round, stukken = [1, 2, 3].slice(0, r.act).flatMap(a => moordFeiten(r, a).map(f => [f[0], f[1]]));
      return moordBlad('Het dossier', 'Alles wat al voorgelezen is, en zeker waar is', [...stukken.reverse(), ['Het slachtoffer', moordZaak(r).slacht]], go('terug', 'Terug'));
    },
    kies: () => `<div class="stage" style="flex:1"><div class="in"><h1 class="mh1" tabindex="-1">Wie wil de eigen kaart zien?</h1><p>Duid je personage aan en neem de gsm even apart.</p>${moordKies(S.round, S.round.kijk)}</div></div>${dock(go('mijnpas', S.round.kijk ? 'Verder' : 'Duid eerst iemand aan', !S.round.kijk), link('terug', 'Terug'))}`,
    mijnpas: () => moordPas(S.round, S.round.kijk, 'Alleen voor', go('mijn', 'Toon mijn kaart'), link('terug', 'Terug') + link('mijne', 'Iemand anders')),
    mijn() {
      // De nieuwste aanwijzing eerst: daarvoor komt men meestal terug.
      const r = S.round, n = r.act + 2;
      return moordRolblad(r, r.kijk, r.page < r.act - 1 ? r.act + 1 - r.page : r.page - r.act + 1, go('bladmijn', r.page + 1 < n ? 'Lees verder' : 'Verberg mijn kaart'), `Alleen voor ${moordNamen(r, r.kijk)}, blad ${r.page + 1} van ${n}`, r.page + 1 < n ? link('terug', 'Verberg') : '');
    },
    point() {
      const r = S.round;
      return `<div class="stage mverhaal" style="flex:1"><div class="in"><h1 tabindex="-1">${r.ties ? 'Gelijke stand: wijs opnieuw' : 'Wie is de moordenaar?'}</h1><p>${r.ties ? 'Wijs nu alleen naar iemand uit de gelijke stand. Is het weer gelijk, dan ontsnapt de moordenaar.' : 'Eerst mag elk personage één zin zeggen: “Ik was het niet, want…” Overleg daarna niet meer.'}</p><p>Leg de gsm in het midden. De app telt af van 3, en bij “Wijs!” wijst iedereen tegelijk naar één verdachte. Ook de moordenaar wijst.</p></div></div>
${dock(go('count', 'Tel af'), (r.ties ? '' : link('terugpraten', 'Terug')) + link('wieiswie', 'Wie is wie') + link('stop', 'Stoppen'))}`;
    },
    stem() {
      const r = S.round, a = r.accused[0];
      return `<div class="stage" style="flex:1"><div class="in"><h1 class="mh1" tabindex="-1">Wie kreeg de meeste vingers?</h1><p>${r.cast.some(o => o.ps.length > 1) ? 'Vingers naar hetzelfde duo tel je samen.' : 'Duid het personage van die speler aan.'}</p>${moordKies(r, a)}</div></div>${dock(go('beschuldig', a ? `Beschuldig ${moordRol(r, a).n}` : 'Duid eerst iemand aan', !a), link('gelijk', 'Gelijke stand') + link('recount', 'Opnieuw wijzen'))}`;
    },
    oordeel() {
      const r = S.round, a = r.accused[0];
      return a ? `<div class="stage solo"><div class="in"><p>Jullie beschuldigen</p><h1 class="fit" style="--n:${Math.max(9, longest(moordRol(r, a).n))}" tabindex="-1">${moordTitel(r, a)}</h1><p>${moordNamen(r, a)}, wat zijn ${moordDuo(r, a) ? 'jullie' : 'je'} laatste woorden?</p>${moordGroot(r, a)}</div></div>${dock(go('waarheid', 'Toon wat er echt gebeurde'))}`
        : `<div class="stage mverhaal" style="flex:1"><div class="in"><h1 tabindex="-1">Jullie raken het niet eens</h1><p>Twee keer gelijk. Terwijl iedereen door elkaar roept, stapt de moordenaar rustig naar buiten.</p></div></div>${dock(go('waarheid', 'Toon wat er echt gebeurde'))}`;
    },
    geheimen() {
      const r = S.round, n = Math.ceil(r.slot.length / 2), nu = r.slot.slice(r.page * 2, r.page * 2 + 2);
      return `<div class="stage"><div class="in"><p class="mkop">${esc(nameOf(moordLezer(r)))}, lees voor</p><h1 class="mh1" tabindex="-1">${r.page ? 'En wie nog?' : 'Iedereen had iets te verbergen'}</h1></div></div>
<div class="body mblad"><div class="in">${nu.map(c => `<section class="mgeheim"><span class="mgez">${moordFigs(r, c)}</span><div><p>${moordVul(r, moordRol(r, c).e, c)}</p><p class="note">Onschuldig. ${moordOnschuld(r, c)}</p></div></section>`).join('')}</div></div>
${dock(go('geheimen', r.page + 1 < n ? 'Wie nog?' : 'Toon de moordenaar'))}`;
    },
    ontmasker() {
      const r = S.round, n = moordRol(r, r.dader).n, duo = moordDuo(r, r.dader);
      const slot = r.accused[0] === r.dader ? `${duo ? 'zijn' : 'is'} ontmaskerd. De groep wint!` : duo ? 'hebben iedereen bedrogen en winnen!' : 'heeft iedereen bedrogen en wint!';
      return `<div class="stage solo"><div class="in"><p>De moordenaar is</p><h1 class="fit" style="--n:${Math.max(9, longest(n))}" tabindex="-1">${cap(n)}</h1><p><b>${moordNamen(r, r.dader)}</b> ${slot}</p>${moordGroot(r, r.dader, true)}</div></div>${dock(go('verhaal', 'Hoe is het gebeurd?'))}`;
    },
    verhaal() {
      const r = S.round, w = moordRol(r, r.dader), v = w.v.map(t => moordVul(r, t, r.dader)), ook = moordPast(moordZaak(r), r.dader, r.cast.map(o => o.c), r.sporen.slice(0, 2)).filter(c => c !== r.dader), lees = `${esc(nameOf(moordLezer(r)))}, lees voor`;
      return r.page === 0 ? moordBlad('Zo ging het', lees, [['Waarom', v[0]], ['Hoe', v[1]], ['En daarna', v[2]]], go('verhaal2', 'Toon de sporen'))
        : moordBlad('Zo kon je het weten', 'Alles samen wijst naar één persoon', [...r.sporen.slice(0, 2).map((i, n) => [moordZaak(r).sporen[i].naam, `De dader: ${moordKen(r, r.dader, i)}. ${n ? `Dat stond op de kaart van ${moordNamen(r, Object.keys(r.bewijs).find(h => r.bewijs[h].k === 'spoor'))}.` : 'Dat is voorgelezen in bedrijf 2.'}`]),
          ['Wie nog kon', `Beide sporen pasten ook bij ${list(ook.map(c => moordWie(r, c)))}. Maar daar was een alibi voor.`], ['Het valse spoor', `“${moordZaak(r).sporen[r.sporen[2]].naam}” heeft niemand gevonden. Zei iemand van wel? Dan was dat gelogen.`], ['Wat niet klopte', `${moordVul(r, '{X}', r.dader)} zei: “${w.c}”</p><p>${w.h}`]], go('einde', 'Naar het einde'));
    },
    einde() {
      const r = S.round, won = r.accused[0] === r.dader, k = S.keep.moord || {};
      return `<div class="stage"><div class="in" style="text-align:center"><h1 tabindex="-1">${won ? 'De groep wint' : 'De moordenaar wint'}</h1><p style="margin-inline:auto">${won ? `Jullie hebben ${moordRol(r, r.dader).n} ontmaskerd. Goed gespeurd.` : `${moordTitel(r, r.dader)} is ermee weggekomen. ${r.accused[0] ? `Sorry, ${moordNamen(r, r.accused[0])}.` : ''}`}</p><div class="duo">${moordFigs(r, r.dader, true)}</div></div></div>
<div class="body"><div class="in"><section><h2>Wie speelde wie?</h2><ul class="rows">${r.cast.flatMap(o => o.ps.map(id => `<li>${fig(byId(id), o.c === r.dader)}<b>${esc(nm(id))}<small>${moordTitel(r, o.c)}</small></b>${o.c === r.dader ? '<span class="tag">dader</span>' : '<span></span>'}</li>`)).join('')}</ul></section>
<section><h2>Stand op deze gsm</h2><p>Opgelost: ${k.groep || 0}. Ontsnapt: ${k.dader || 0}.</p></section></div></div>${dock(go('start', 'Nog een zaak'), link('home', 'Spelers en instellingen'))}`;
    }
  },
  actions: {
    decor() { const r = S.round; if (r.page < 2) { r.page++; r.step++; } else { r.page = 0; r.turn = 0; moordGa('pass'); } },
    toon() { S.round.page = 0; moordGa('card'); },
    blad() { const r = S.round; if (r.page < 2) { r.page++; r.step++; } else this.klaar(); },
    klaar() {
      const r = S.round;
      r.page = 0;
      if (r.act === 1) return moordGa('voorstel'); // meteen hardop voorstellen: zo gaat de gsm maar één keer rond
      if (++r.turn < r.cast.length) return moordGa('pass');
      r.turn = 0; r.feit = 0; moordGa('feit');
    },
    feit() { const r = S.round; if (r.feit + 1 < moordFeiten(r, r.act).length) { r.feit++; r.step++; } else this.praat(); },
    voorstel() { const r = S.round; if (r.turn + 1 < r.cast.length) { r.turn++; moordGa('pass'); } else { r.turn = 0; r.feit = 0; moordGa('feit'); } },
    praat() {
      const r = S.round, eigen = r.cast.map(o => ['q', o.c]), al = MOORD_VRAGEN[r.act].map((_, i) => ['a', i]);
      // De vragen aan elk personage zijn in bedrijf 1 al gesteld tijdens het rondgeven, behalve de laatste.
      r.vragen = r.act === 1 ? [eigen.pop(), ...shuffle(al), ...shuffle(eigen)] : [...shuffle(al), ...shuffle(eigen)];
      r.vraag = 0; r.om = false; r.timer = opt().klok ? { left: opt().klok * 60, end: null } : null;
      moordGa('play');
      if (r.timer) runClock();
    },
    andere() { S.round.vraag++; },
    loop() { runClock(); },
    pauze() { stopClock(); },
    verder() { const r = S.round; stopClock(); moordGa(r.act < 3 ? 'bedrijf' : 'point'); r.terug = 'play'; },
    begin() { const r = S.round; r.act++; r.timer = null; r.om = false; r.turn = 0; r.page = 0; r.terug = null; moordGa('pass'); },
    terugpraten() { S.round.terug = null; moordGa('play'); },
    // Naslag: onthoudt vanwaar je kwam
    wieiswie() { S.round.terug = S.screen; S.screen = 'wie'; },
    dossier() { S.round.terug = S.screen; S.screen = 'dossier'; },
    mijne() { const r = S.round; if (S.screen === 'play') r.terug = 'play'; r.kijk = null; S.screen = 'kies'; },
    terug() { const r = S.round; S.screen = r.terug || 'play'; r.page = ['pass', 'card'].includes(S.screen) ? 0 : r.page; r.terug = null; r.kijk = null; },
    mijnpas() { S.screen = 'mijnpas'; },
    mijn() { S.round.page = 0; moordGa('mijn'); },
    bladmijn() { const r = S.round; if (r.page + 1 < r.act + 2) { r.page++; r.step++; } else this.terug(); },
    strike(v) { const r = S.round; r.weg = r.weg.includes(v) ? r.weg.filter(x => x !== v) : [...r.weg, v]; },
    pick(v) { const r = S.round; if (S.screen === 'stem') r.accused = [v]; else r.kijk = v; },
    gelijk() { const r = S.round; r.accused = []; if (r.ties++) moordGa('oordeel'); else moordGa('point'); },
    beschuldig() { moordGa('oordeel'); },
    waarheid() {
      const r = S.round, a = r.accused[0], goed = shuffle(r.cast.map(o => o.c).filter(c => c !== r.dader && c !== a));
      r.slot = a && a !== r.dader ? [...goed, a] : goed; r.page = 0; moordGa('geheimen');
    },
    geheimen() {
      const r = S.round;
      if ((r.page + 1) * 2 < r.slot.length) { r.page++; r.step++; return; }
      const k = S.keep.moord ??= { groep: 0, dader: 0 }; k[r.accused[0] === r.dader ? 'groep' : 'dader']++;
      moordGa('ontmasker');
    },
    verhaal() { S.round.page = 0; moordGa('verhaal'); },
    verhaal2() { S.round.page = 1; S.round.step++; },
    einde() { moordGa('einde'); }
  }
});

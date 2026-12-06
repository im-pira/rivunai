const width = 736;
const height = 952;

const rings = Array.from({ length: 9 }, (_, index) => {
    const radius = 64 + index * 46;
    const opacity = (0.5 - index * 0.04).toFixed(2);
    return `<circle cx="368" cy="404" r="${radius}" fill="none" stroke="#ffd9c7" stroke-opacity="${opacity}" stroke-width="${index % 2 ? 3 : 7}"/>`;
}).join("");

const stripes = Array.from({ length: 12 }, (_, index) => {
    const y = 700 + index * 22;
    return `<rect x="0" y="${y}" width="${width}" height="${6 + index}" fill="#16060a" fill-opacity="${(0.28 + index * 0.05).toFixed(2)}"/>`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2a2f"/><stop offset="1" stop-color="#b30f1c"/></linearGradient>
<radialGradient id="sun" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stop-color="#ffe3cf"/><stop offset="0.55" stop-color="#ff9a78"/><stop offset="1" stop-color="#e0243a"/></radialGradient>
<clipPath id="frame"><rect width="${width}" height="${height}"/></clipPath>
</defs>
<g clip-path="url(#frame)">
<rect width="${width}" height="${height}" fill="url(#sky)"/>
${rings}
<circle cx="368" cy="404" r="150" fill="url(#sun)"/>
<path d="M-40 640C120 520 250 560 368 640S620 760 780 600V992H-40Z" fill="#2a0a10"/>
<path d="M-40 740C140 650 260 700 400 760S650 860 780 740V992H-40Z" fill="#16060a"/>
<circle cx="560" cy="250" r="34" fill="#16060a"/>
<circle cx="560" cy="250" r="14" fill="#ffd9c7"/>
<path d="M120 190 168 282 72 282Z" fill="none" stroke="#16060a" stroke-width="8" stroke-linejoin="round"/>
${stripes}
</g>
</svg>`;

export const nftArtwork = `data:image/svg+xml,${encodeURIComponent(svg)}`;

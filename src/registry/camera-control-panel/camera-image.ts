const size = 736;

const waves = Array.from({ length: 4 }, (_, index) => {
    const y = 470 + index * 26;
    return `<path d="M170 ${y}C250 ${y - 14} 310 ${y + 14} 368 ${y}S486 ${y - 14} 566 ${y}" fill="none" stroke="#000" stroke-width="${5 - index}" stroke-linecap="round"/>`;
}).join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
<rect width="${size}" height="${size}" fill="#fff"/>
<circle cx="440" cy="300" r="52" fill="#000"/>
<path d="M150 440 292 250 372 360 438 296 586 440Z" fill="#000"/>
<path d="M232 440 292 360 332 410 372 360 420 440Z" fill="#fff"/>
${waves}
</svg>`;

export const cameraImage = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const encode = (value: string) => encodeURIComponent(value).replace(/'/g, "%27").replace(/"/g, "%22");

export const posterDataUri = (title: string, accent: string, glow: string) => {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='800' height='1200' viewBox='0 0 800 1200'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='${accent}'/>
          <stop offset='70%' stop-color='${glow}'/>
          <stop offset='100%' stop-color='#0b0b10'/>
        </linearGradient>
      </defs>
      <rect width='800' height='1200' rx='48' fill='url(#g)'/>
      <rect width='800' height='1200' rx='48' fill='rgba(0,0,0,0.35)'/>
      <rect x='64' y='64' width='672' height='1072' rx='40' fill='rgba(0,0,0,0.08)' stroke='rgba(255,255,255,0.15)' stroke-width='2'/>
      <text x='80' y='980' fill='rgba(255,255,255,0.95)' font-family='Bebas Neue, sans-serif' font-size='86' letter-spacing='3'>${title}</text>
      <text x='80' y='1050' fill='rgba(255,255,255,0.7)' font-family='DM Sans, sans-serif' font-size='28' letter-spacing='4'>BABYFLIX ORIGINAL</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encode(svg)}`;
};

export const backdropDataUri = (title: string, accent: string, glow: string) => {
  const svg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900' viewBox='0 0 1600 900'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0%' stop-color='#09090f'/>
          <stop offset='45%' stop-color='${glow}'/>
          <stop offset='100%' stop-color='${accent}'/>
        </linearGradient>
        <radialGradient id='r' cx='0.15' cy='0.2' r='0.8'>
          <stop offset='0%' stop-color='rgba(255,255,255,0.25)'/>
          <stop offset='70%' stop-color='rgba(255,255,255,0)'/>
        </radialGradient>
      </defs>
      <rect width='1600' height='900' fill='url(#g)'/>
      <rect width='1600' height='900' fill='url(#r)'/>
      <rect x='80' y='80' width='1440' height='740' rx='48' fill='rgba(0,0,0,0.25)' stroke='rgba(255,255,255,0.12)' stroke-width='2'/>
      <text x='140' y='580' fill='rgba(255,255,255,0.92)' font-family='Bebas Neue, sans-serif' font-size='140' letter-spacing='6'>${title}</text>
      <text x='140' y='660' fill='rgba(255,255,255,0.7)' font-family='DM Sans, sans-serif' font-size='36' letter-spacing='5'>STREAMING NOW</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encode(svg)}`;
};

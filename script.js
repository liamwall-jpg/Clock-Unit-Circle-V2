// script.js — unchanged behavior, kept centered layout working
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('unitCircle');
  const ctx = canvas.getContext('2d');

  // Controls
  const angleInput = document.getElementById('angleInput');
  const angleSlider = document.getElementById('angleSlider');
  const angleRadSpan = document.getElementById('angleRad');
  const themeToggle = document.getElementById('themeToggle');

  // Info elements
  const qElem = document.getElementById('quadrant');
  const angleElem = document.getElementById('angle');
  const radElem = document.getElementById('radians');
  const cosElem = document.getElementById('cos');
  const sinElem = document.getElementById('sin');
  const tanElem = document.getElementById('tan');
  const cscElem = document.getElementById('csc');
  const secElem = document.getElementById('sec');
  const cotElem = document.getElementById('cot');

  // Geometry
  const center = { x: canvas.width / 2, y: canvas.height / 2 };
  const radius = 300 - 50; // keep labels clear

  // Exact table (same as before)
  const angles = [
    {deg:0, rad:"0", cos:"1", sin:"0"},
    {deg:30, rad:"π/6", cos:"√3/2", sin:"1/2"},
    {deg:45, rad:"π/4", cos:"√2/2", sin:"√2/2"},
    {deg:60, rad:"π/3", cos:"1/2", sin:"√3/2"},
    {deg:90, rad:"π/2", cos:"0", sin:"1"},
    {deg:120, rad:"2π/3", cos:"-1/2", sin:"√3/2"},
    {deg:135, rad:"3π/4", cos:"-√2/2", sin:"√2/2"},
    {deg:150, rad:"5π/6", cos:"-√3/2", sin:"1/2"},
    {deg:180, rad:"π", cos:"-1", sin:"0"},
    {deg:210, rad:"7π/6", cos:"-√3/2", sin:"-1/2"},
    {deg:225, rad:"5π/4", cos:"-√2/2", sin:"-√2/2"},
    {deg:240, rad:"4π/3", cos:"-1/2", sin:"-√3/2"},
    {deg:270, rad:"3π/2", cos:"0", sin:"-1"},
    {deg:300, rad:"5π/3", cos:"1/2", sin:"-√3/2"},
    {deg:315, rad:"7π/4", cos:"√2/2", sin:"-√2/2"},
    {deg:330, rad:"11π/6", cos:"√3/2", sin:"-1/2"},
    {deg:360, rad:"2π", cos:"1", sin:"0"}
  ];

  const trigExact = {
    0:   { tan:"0",         csc:"undefined", sec:"1",          cot:"undefined" },
    30:  { tan:"√3/3",      csc:"2",         sec:"2√3/3",     cot:"√3" },
    45:  { tan:"1",         csc:"√2",        sec:"√2",        cot:"1" },
    60:  { tan:"√3",        csc:"2√3/3",     sec:"2",         cot:"√3/3" },
    90:  { tan:"undefined", csc:"1",         sec:"undefined", cot:"0" },
    120: { tan:"-√3",       csc:"2√3/3",     sec:"-2",        cot:"-√3/3" },
    135: { tan:"-1",        csc:"√2",        sec:"-√2",       cot:"-1" },
    150: { tan:"-√3/3",     csc:"2",         sec:"-2√3/3",    cot:"-√3" },
    180: { tan:"0",         csc:"undefined", sec:"-1",        cot:"undefined" },
    210: { tan:"√3/3",      csc:"-2",        sec:"-2√3/3",    cot:"√3" },
    225: { tan:"1",         csc:"-√2",       sec:"-√2",       cot:"1" },
    240: { tan:"√3",        csc:"-2√3/3",    sec:"-2",        cot:"√3/3" },
    270: { tan:"undefined", csc:"-1",        sec:"undefined", cot:"0" },
    300: { tan:"-√3",       csc:"-2√3/3",    sec:"2",         cot:"-√3/3" },
    315: { tan:"-1",        csc:"-√2",       sec:"√2",        cot:"-1" },
    330: { tan:"-√3/3",     csc:"-2",        sec:"2√3/3",     cot:"-√3" },
    360: { tan:"0",         csc:"undefined", sec:"1",         cot:"undefined" }
  };

  const quadrants = [{text:"I"},{text:"II"},{text:"III"},{text:"IV"}];

  /* helpers */
  function gcd(a,b){ return b === 0 ? a : gcd(b, a % b); }
  function degToPiString(deg) {
    deg = ((deg % 360) + 360) % 360;
    if (deg === 0) return "0";
    const numer = deg;
    const denom = 180;
    const g = gcd(numer, denom);
    const n = numer / g;
    const d = denom / g;
    if (d === 1) return `${n}π`;
    if (n === 1) return `π/${d}`;
    return `${n}π/${d}`;
  }
  function findExactEntry(deg) {
    deg = Math.round(((deg % 360) + 360) % 360);
    return angles.find(a => a.deg === deg);
  }
  function degFromHourAngle(hourAngle) {
    let unitAngle = Math.PI/2 - hourAngle;
    if (unitAngle < 0) unitAngle += 2*Math.PI;
    return Math.round(unitAngle * 180 / Math.PI) % 360;
  }
  function hourAngleFromDeg(deg) {
    return Math.PI/2 - (deg * Math.PI / 180);
  }

  /* drawing */
  function drawClockFace() {
    const colors = getComputedStyle(document.documentElement);
    const quadColors = [
      colors.getPropertyValue('--quad1') || 'rgba(255,0,0,0.08)',
      colors.getPropertyValue('--quad2') || 'rgba(0,128,0,0.08)',
      colors.getPropertyValue('--quad3') || 'rgba(0,0,255,0.06)',
      colors.getPropertyValue('--quad4') || 'rgba(255,204,0,0.06)'
    ];

    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const startAngle = i * Math.PI/2 - Math.PI/2;
      const endAngle = (i+1) * Math.PI/2 - Math.PI/2;
      ctx.moveTo(center.x, center.y);
      ctx.arc(center.x, center.y, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = quadColors[i];
      ctx.fill();
    }

    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, 2*Math.PI);
    ctx.strokeStyle = colors.getPropertyValue('--border') || 'black';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(center.x - radius, center.y);
    ctx.lineTo(center.x + radius, center.y);
    ctx.moveTo(center.x, center.y - radius);
    ctx.lineTo(center.x, center.y + radius);
    ctx.strokeStyle = colors.getPropertyValue('--grid') || 'gray';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = colors.getPropertyValue('--text') || '#111';
    ctx.font = '22px sans-serif';
    const quadOffset = radius / 3;
    const quadAngles = [Math.PI/4, 3*Math.PI/4, 5*Math.PI/4, 7*Math.PI/4];
    quadrants.forEach((q,i) => {
      const x = center.x + quadOffset * Math.cos(quadAngles[i]);
      const y = center.y - quadOffset * Math.sin(quadAngles[i]);
      ctx.fillText(q.text, x - 6, y + 6);
    });

    ctx.fillStyle = colors.getPropertyValue('--marker') || 'red';
    ctx.font = '14px sans-serif';
    angles.forEach(a => {
      const rad = a.deg * Math.PI / 180;
      const x = center.x + radius * Math.cos(rad);
      const y = center.y - radius * Math.sin(rad);
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, 2*Math.PI);
      ctx.fill();

      let labelDist = 30;
      if (a.deg === 0) labelDist = -20;
      if (a.deg === 360) labelDist = 30;
      if ([120,135,150].includes(a.deg)) labelDist = 40;
      const lx = center.x + (radius + labelDist) * Math.cos(rad);
      const ly = center.y - (radius + labelDist) * Math.sin(rad);

      ctx.fillStyle = colors.getPropertyValue('--text') || '#111';
      ctx.fillText(`${a.deg}°`, lx - 12, ly - 4);
      ctx.fillText(`(${a.rad})`, lx - 12, ly + 14);
    });
  }

  function drawHands(hourAngle) {
    const colors = getComputedStyle(document.documentElement);

    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(center.x + 140 * Math.cos(hourAngle - Math.PI/2),
               center.y + 140 * Math.sin(hourAngle - Math.PI/2));
    ctx.strokeStyle = colors.getPropertyValue('--hour-color') || '#000';
    ctx.lineWidth = 8;
    ctx.stroke();

    const minuteAngle = hourAngle * 12;
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(center.x + 200 * Math.cos(minuteAngle - Math.PI/2),
               center.y + 200 * Math.sin(minuteAngle - Math.PI/2));
    ctx.strokeStyle = colors.getPropertyValue('--minute-color') || '#000';
    ctx.lineWidth = 5;
    ctx.stroke();

    const secondAngle = hourAngle * 720;
    ctx.beginPath();
    ctx.moveTo(center.x, center.y);
    ctx.lineTo(center.x + 230 * Math.cos(secondAngle - Math.PI/2),
               center.y + 230 * Math.sin(secondAngle - Math.PI/2));
    ctx.strokeStyle = colors.getPropertyValue('--second-color') || 'red';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  /* info update */
  function updateInfoFromHourAngle(hourAngle) {
    const deg = degFromHourAngle(hourAngle);
    setControlsDeg(deg);

    const exact = findExactEntry(deg);
    const radPi = degToPiString(deg);

    qElem.textContent = quadrantString(deg);
    angleElem.textContent = deg;
    radElem.textContent = exact ? exact.rad : radPi;
    angleRadSpan.textContent = radPi;

    if (exact) {
      cosElem.textContent = `cos(${exact.rad}) = ${exact.cos}`;
      sinElem.textContent = `sin(${exact.rad}) = ${exact.sin}`;
      const m = trigExact[deg];
      tanElem.textContent = `tan(${exact.rad}) = ${m.tan}`;
      cscElem.textContent = `csc(${exact.rad}) = ${m.csc}`;
      secElem.textContent = `sec(${exact.rad}) = ${m.sec}`;
      cotElem.textContent = `cot(${exact.rad}) = ${m.cot}`;
    } else {
      const rad = deg * Math.PI / 180;
      const cosv = Math.cos(rad);
      const sinv = Math.sin(rad);
      const tanv = Math.tan(rad);

      cosElem.textContent = `cos(${radPi}) ≈ ${cosv.toFixed(3)}`;
      sinElem.textContent = `sin(${radPi}) ≈ ${sinv.toFixed(3)}`;
      tanElem.textContent = (Math.abs(cosv) < 1e-9) ? `tan(${radPi}) = undefined` : `tan(${radPi}) ≈ ${tanv.toFixed(3)}`;
      cscElem.textContent = (Math.abs(sinv) < 1e-9) ? `csc(${radPi}) = undefined` : `csc(${radPi}) ≈ ${(1/sinv).toFixed(3)}`;
      secElem.textContent = (Math.abs(cosv) < 1e-9) ? `sec(${radPi}) = undefined` : `sec(${radPi}) ≈ ${(1/cosv).toFixed(3)}`;
      cotElem.textContent = (Math.abs(tanv) < 1e-9) ? `cot(${radPi}) = undefined` : `cot(${radPi}) ≈ ${(1/tanv).toFixed(3)}`;
    }
  }

  function quadrantString(deg) {
    if (deg > 0 && deg < 90) return "I";
    if (deg > 90 && deg < 180) return "II";
    if (deg > 180 && deg < 270) return "III";
    if (deg > 270 && deg < 360) return "IV";
    if (deg === 0 || deg === 360) return "I";
    if (deg === 90) return "II";
    if (deg === 180) return "III";
    if (deg === 270) return "IV";
    return "";
  }

  function setControlsDeg(deg) {
    deg = Math.round(((deg % 360) + 360) % 360);
    if (angleSlider.value != deg) angleSlider.value = deg;
    if (parseInt(angleInput.value,10) !== deg) angleInput.value = deg;
    const exact = findExactEntry(deg);
    if (radElem) radElem.textContent = exact ? exact.rad : degToPiString(deg);
  }

  function drawSceneFromDeg(deg) {
    const hourAngle = hourAngleFromDeg(deg);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawClockFace();
    drawHands(hourAngle);
    updateInfoFromHourAngle(hourAngle);
  }

  /* input handlers */
  const numInput = document.getElementById('angleInput');
  numInput.addEventListener('input', (e) => {
    let v = Number(e.target.value);
    if (isNaN(v)) v = 0;
    v = Math.max(0, Math.min(360, Math.round(v)));
    drawSceneFromDeg(v);
  });

  angleSlider.addEventListener('input', (e) => {
    const v = Number(e.target.value);
    angleInput.value = v;
    drawSceneFromDeg(v);
  });

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left - center.x;
    const y = e.clientY - rect.top - center.y;
    const hourAngle = Math.atan2(x, -y); // clockwise from 12
    const deg = degFromHourAngle(hourAngle);
    drawSceneFromDeg(deg);
  });

  /* theme toggle */
  function getTheme(){ return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
  function setTheme(t){
    if(t === 'dark') document.documentElement.setAttribute('data-theme','dark');
    else document.documentElement.removeAttribute('data-theme');
    themeToggle.textContent = t === 'dark' ? 'Switch to Light' : 'Switch to Dark';
  }
  (function initTheme(){
    const saved = localStorage.getItem('uClockTheme');
    if (saved === 'dark' || saved === 'light') setTheme(saved);
    else setTheme('light');
  })();
  themeToggle.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('uClockTheme', next); } catch(e){}
    drawSceneFromDeg(Number(angleSlider.value || 0));
  });

  drawSceneFromDeg(0);

  // expose for debugging
  window.uClock = { drawSceneFromDeg, degToPiString };
});

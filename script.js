const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');

// ✅ Fix: Use lowercase for width/height
const W = canvas.width;
const H = canvas.height;
const cx = W / 2;
const cy = H / 2;

// Animation state
let start = null;
let pulseSpeed = 1.2;
let baseScale = 12;
let colorIndex = 0;

const colorPalette = [
    { fill: '#ff4b6e', stroke: '#ff2a55' },
    { fill: '#ffb3c6', stroke: '#ff6f98' },
    { fill: '#ff6f61', stroke: '#ff3a1f' },
    { fill: '#ffd86b', stroke: '#ffb42b' },
     { fill: '#b3e8ffff', stroke: '#7d6fffff' },
    { fill: '#230502ff', stroke: '#f7eeedff' },
    { fill: '#6bff7fff', stroke: '#00fe00ff' },
     { fill: '#f50606ff', stroke: '#690622ff' },
    { fill: '#1bb6ddff', stroke: '#ff3a1f' },
    { fill: '#ffd86b', stroke: '#8c5d05ff' },
     { fill: '#c00f3bff', stroke: '#a012edff' },
    { fill: '#afdf12ff', stroke: '#140336ff' },
    { fill: '#2a0d3fff', stroke: '#008f64ff' }
];

// Gambar hati pakai rumus matematika
function drawHeart(scaleFactor, fillStyle, strokeStyle) {
    ctx.save();
    ctx.translate(cx, cy + 20);
    ctx.scale(scaleFactor, scaleFactor);
    ctx.beginPath();

    const steps = 200;
    for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t)
            - 2 * Math.cos(3 * t) - Math.cos(4 * t));

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }

    ctx.closePath();
    ctx.shadowColor = strokeStyle;
    ctx.shadowBlur = 20;
    ctx.fillStyle = fillStyle;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.lineWidth = 0.9 / scaleFactor;
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();

    ctx.restore();
}

// Loop animasi
function render(timestamp) {
    if (!start) start = timestamp;
    const elapsed = (timestamp - start) / 1000;

    ctx.clearRect(0, 0, W, H);

    const gradient = ctx.createLinearGradient(0, 0, 0, H);
    gradient.addColorStop(0, 'rgba(255,255,255,0.02)');
    gradient.addColorStop(1, 'rgba(0,0,0,0.2)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, H);

    const pulse = 1 + 0.06 * Math.sin(elapsed * Math.PI * pulseSpeed);
    const scale = baseScale * pulse;
    const col = colorPalette[colorIndex % colorPalette.length];

    drawHeart(scale, col.fill, col.stroke);

    ctx.save();
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.ellipse(cx - scale * 6, cy - scale * 7, scale * 3.6, scale * 1.4, -0.6, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(render);
}

// Ganti warna saat klik canvas
canvas.addEventListener('click', () => {
    colorIndex = (colorIndex + 1) % colorPalette.length;
});

// Ubah kecepatan saat tekan Space
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        pulseSpeed = (pulseSpeed === 1.2) ? 2.6 : 1.2;
    }
});

// Mulai animasi
requestAnimationFrame(render);

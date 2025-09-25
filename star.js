const starsContainer = document.getElementById('stars');
const totalStars = 130;

for (let i = 0; i < totalStars; i++) {
  const star = document.createElement('div');
  star.classList.add('star');

  // Ukuran acak antara 1px hingga 3px
  const size = Math.random() * 2 + 1;
  star.style.width = `${size}px`;
  star.style.height = `${size}px`;

  // Posisi acak di layar
  star.style.left = `${Math.random() * 100}%`;
  star.style.top = `${Math.random() * 100}%`;

  // Animasi gerakan acak durasinya
  const duration = 40 + Math.random() * 50;
  star.style.animation = `starFloat ${duration}s linear infinite`;

  // Opacity acak
  star.style.opacity = (Math.random() * 0.5 + 0.3).toFixed(2);

  // Opsional: tambahkan sedikit variasi warna
  const colors = ['#fff', '#cfe9ff', '#e0e0ff', '#ffeedd'];
  star.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

  // Opsional: blur untuk efek depth
  if (Math.random() < 0.3) {
    star.style.filter = 'blur(1px)';
  }

  starsContainer.appendChild(star);
}

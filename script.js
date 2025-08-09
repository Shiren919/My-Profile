  // Binary efekt (Canvas ile)
  const introOverlay = document.getElementById('intro-overlay');
  const canvas = document.createElement('canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.position = "absolute";
  canvas.style.top = "0";
  canvas.style.left = "0";
  canvas.style.zIndex = "1";
  introOverlay.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const fontSize = 14; // Küçük yazı
  const columns = Math.floor(canvas.width / fontSize);
  const drops = Array(columns).fill(1);
  const characters = "01";

  function drawMatrix() {
    // Hafif siyah şeffaf katman ile iz efekti
    ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#00cc00"; // Loş yeşil
    ctx.font = fontSize + "px monospace";

    for (let i = 0; i < drops.length; i++) {
      const char = characters.charAt(Math.floor(Math.random() * characters.length));
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      // Satır ekranı geçtiyse rastgele başa dön
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(drawMatrix, 50);

  // 4 saniye sonra yavaşça saydamlaşma
  setTimeout(() => {
    introOverlay.style.transition = "opacity 2s ease";
    introOverlay.style.opacity = "0";
    setTimeout(() => {
      introOverlay.style.display = "none"; // tamamen kaldır
    }, 2000);
  }, 4000);
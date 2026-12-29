/**
 * ============================================================================
 * KONFIGURASI WEBSITE ULANG TAHUN (MUDAH DIKUSTOMISASI)
 * ============================================================================
 * Ubah data di bawah ini untuk menyesuaikan nama, umur, tanggal, warna tema,
 * seluruh pesan, daftar foto, serta musik latar.
 */
const BIRTHDAY_CONFIG = {
  // Data utama orang yang berulang tahun
  recipientName: "Ulan",
  nickname: "Ulan",
  age: 24,
  birthDate: "31 Desember 2026",
  shortDate: "31 Des 2026",
  senderName: "Dari Seseorang yang Selalu Mendukungmu",

  // Warna utama tema (otomatis diterapkan ke CSS variables)
  themeColors: {
    pink: "#f6b8d0",
    pinkDeep: "#e26f9b",
    pinkSoft: "#ffe8f1",
    lavender: "#d5c6f7",
    lavenderDeep: "#9478d6",
    lavenderSoft: "#f1ecff",
    cream: "#fff8f2",
    gold: "#f5c36b",
    ink: "#3c273b",
  },

  // Bagian 1: Halaman Pembuka
  opening: {
    eyebrow: "Undangan Spesial",
    title: "Ada sesuatu yang spesial untukmu!",
    subtitle:
      "Sentuh amplopnya atau tekan tombol di bawah untuk membuka kejutan kecil yang sudah disiapkan dengan sepenuh hati.",
    buttonText: "Buka Kejutan",
  },

  // Bagian 2: Ucapan Utama (Hero)
  hero: {
    greeting: "Happy Birthday!",
    typingMessages: [
      "Selamat bertambah usia, semoga hari ini terasa hangat, ringan, dan penuh tawa manis.",
      "Terima kasih sudah hadir dan selalu membawa warna yang lembut di setiap cerita.",
      "Jangan lupa senyum hari ini, karena dunia jadi lebih cantik saat kamu bahagia.",
    ],
  },

  // Bagian 3: Kue Ulang Tahun Interaktif
  cake: {
    title: "Waktunya Tiup Lilin",
    subtitle:
      "Pejamkan mata sejenak, pikirkan satu harapan terbaikmu, lalu tekan tombol di bawah atau sentuh kuenya.",
    blowButton: "Tiup Lilin",
    relightButton: "Nyalakan Lagi",
    wishTitle: "Semoga semua harapanmu menjadi kenyataan!",
    wishMessage:
      "Semoga setiap langkahmu di tahun yang baru selalu ditemani kebahagiaan, kesehatan, keberanian, dan hal-hal kecil yang bikin hati hangat.",
    wishPlaceholder: "Tulis satu harapan rahasiamu di sini...",
  },

  // Bagian 4: Pesan Spesial
  specialMessage: {
    label: "A Little Note",
    title: "Pesan Spesial Untukmu",
    paragraphs: [
      "Di hari ulang tahunmu ini, semoga tidak ada beban yang terasa terlalu berat dan tidak ada mimpi yang terasa terlalu jauh. Kamu sudah bertahan dan berkembang sejauh ini dan itu sesuatu yang layak banget untuk dirayakan.",
      "Kalau nanti ada hari yang sedikit mendung, ingat saja kalau selalu ada orang yang mendoakan langkahmu diam-diam, menertawakan cerita recehmu, dan diam-diam bangga melihat cara kamu menjalani hari-hari dengan lembut.",
      "Semoga usiamu yang baru membawa lebih banyak tawa lepas, tidur yang nyenyak, rezeki yang lapang, dan kejutan-kejutan baik yang tidak terduga.",
    ],
    closingLine: "Dengan penuh doa dan senyum hangat,",
    cardHint: "Tekan kartu ini",
  },

  // Bagian 5: Galeri Kenangan
  gallery: {
    label: "Sweet Memories",
    title: "Galeri Kenangan",
    subtitle:
      "Kumpulan potongan momen kecil yang manis. Klik foto mana saja untuk melihatnya lebih dekat.",
  },

  // Daftar foto (4 foto pribadi di folder assets/images/)
  photos: [
    {
      src: "assets/images/memory-1.jpg",
      title: "Santai Sore di Tepi Pantai",
      date: "Momen 01",
      caption:
        "Vibe santai, minuman segar, dan suasana sore yang tenang — selalu kelihatan effortless dan manis.",
      tilt: -2.0,
    },
    {
      src: "assets/images/memory-2.jpg",
      title: "Langkah Cantik di Tengah Kota",
      date: "Momen 02",
      caption:
        "Di antara gedung-gedung tinggi dan hiruk pikuk kota, tetap paling mencuri perhatian dengan gaya yang keren.",
      tilt: 1.8,
    },
    {
      src: "assets/images/memory-3.jpg",
      title: "Biru Langit & Ombak Tenang",
      date: "Momen 03",
      caption:
        "Perpaduan langit biru cerah, angin laut, dan dress putih yang anggun seperti adegan film favorit.",
      tilt: -1.5,
    },
    {
      src: "assets/images/memory-4.jpg",
      title: "Golden Hour di Pinggir Laut",
      date: "Momen 04",
      caption:
        "Cahaya sore yang hangat memang paling cocok jatuh di senyuman dan momen setenang ini.",
      tilt: 2.0,
    },
  ],

  // Bagian 6: Kejutan Terakhir
  finale: {
    label: "One Last Thing",
    title: "Kejutan Terakhir",
    subtitle:
      "Ada satu kotak hadiah kecil lagi yang menunggu untuk dibuka. Siap melihat isinya?",
    buttonText: "Satu Kejutan Lagi",
    replayButton: "Tutup Hadiah",
    surpriseBadge: "Selamat Ulang Tahun!",
    closingTitle: "Terima Kasih Sudah Menjadi Dirimu",
    closingMessage:
      "Tidak ada kata yang cukup panjang untuk merangkum betapa berharganya dirimu. Tetaplah tumbuh dengan cara yang paling nyaman, tetaplah tertawa lepas, dan percayalah bahwa tahun ini akan membawa begitu banyak cerita indah yang pantas kamu kenang.",
    closingNote: "Sekali lagi, selamat ulang tahun yang paling manis!",
    wishesChips: [
      "Sehat & Bahagia Selalu",
      "Semua Doa Terkabul",
      "Banyak Tawa & Cerita Indah",
      "Dikelilingi Orang Baik",
    ],
  },

  // Pengaturan Musik Latar
  // Kosongkan `src: ""` untuk memakai kotak musik "Happy Birthday" bawaan (tanpa file eksternal),
  // atau isi misal `src: "assets/music/birthday.mp3"` jika sudah punya file musik sendiri.
  music: {
    src: "",
    autoStartOnOpen: true,
    volume: 0.24,
    labelOn: "Musik Aktif",
    labelOff: "Putar Musik",
  },

  // Footer
  footer: {
    text: "Dibuat dengan penuh kehangatan khusus untuk hari spesialmu.",
    backToTop: "Kembali ke Awal",
  },
};

/* ============================================================================
 * INISIALISASI & REFERENSI DOM
 * ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const dom = {
    body: document.body,
    loader: document.getElementById("loader"),
    topNav: document.getElementById("top-nav"),
    navLinks: document.querySelectorAll(".top-nav__link"),
    navBrandName: document.getElementById("nav-brand-name"),
    bgSparkles: document.getElementById("bg-sparkles"),
    bgBalloons: document.getElementById("bg-balloons"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    heartLayer: document.getElementById("heart-layer"),
    bgAudio: document.getElementById("bg-audio"),

    // Opening
    opening: document.getElementById("opening"),
    openingEyebrow: document.getElementById("opening-eyebrow-text"),
    openingTitle: document.getElementById("opening-title"),
    openingSubtitle: document.getElementById("opening-subtitle"),
    openBtnLabel: document.getElementById("open-btn-label"),
    openSurpriseBtn: document.getElementById("open-surprise-btn"),
    envelopeTrigger: document.getElementById("envelope-trigger"),
    envelopeDateTag: document.getElementById("envelope-date-tag"),
    envelopeRecipientName: document.getElementById("envelope-recipient-name"),

    // Main
    mainExperience: document.getElementById("main-experience"),

    // Hero
    heroDateBadge: document.getElementById("hero-date-badge"),
    heroAgeBadge: document.getElementById("hero-age-badge"),
    heroGreeting: document.getElementById("hero-greeting"),
    heroName: document.getElementById("hero-name"),
    typingText: document.getElementById("typing-text"),
    replayTypingBtn: document.getElementById("replay-typing-btn"),

    // Cake
    cakeTitle: document.getElementById("cake-title"),
    cakeSubtitle: document.getElementById("cake-subtitle"),
    cakeStage: document.getElementById("cake-stage"),
    cakeInteractive: document.getElementById("cake-interactive"),
    candles: document.querySelectorAll(".candle"),
    blowBtn: document.getElementById("blow-candles-btn"),
    blowBtnLabel: document.getElementById("blow-btn-label"),
    relightBtn: document.getElementById("relight-candles-btn"),
    relightBtnLabel: document.getElementById("relight-btn-label"),
    cakeWish: document.getElementById("cake-wish"),
    wishTitle: document.getElementById("wish-title"),
    wishMessage: document.getElementById("wish-message"),
    wishForm: document.getElementById("wish-form"),
    wishInput: document.getElementById("wish-input"),
    wishSavedNote: document.getElementById("wish-saved-note"),

    // Special Message
    messageLabel: document.getElementById("message-label"),
    messageTitle: document.getElementById("message-title"),
    cardDateLabel: document.getElementById("card-date-label"),
    cardRecipientName: document.getElementById("card-recipient-name"),
    messageParagraphs: document.getElementById("message-paragraphs"),
    messageClosingLine: document.getElementById("message-closing-line"),
    messageSignature: document.getElementById("message-signature"),
    cardHint: document.querySelector("#card-hint span"),
    specialCard: document.getElementById("special-card"),

    // Gallery & Lightbox
    galleryLabel: document.getElementById("gallery-label"),
    galleryTitle: document.getElementById("gallery-title"),
    gallerySubtitle: document.getElementById("gallery-subtitle"),
    galleryGrid: document.getElementById("gallery-grid"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxDate: document.getElementById("lightbox-date"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),

    // Finale
    finaleLabel: document.getElementById("finale-label"),
    finaleTitle: document.getElementById("finale-title"),
    finaleSubtitle: document.getElementById("finale-subtitle"),
    giftStage: document.getElementById("gift-stage"),
    giftBox: document.getElementById("gift-box"),
    finalSurpriseBtn: document.getElementById("final-surprise-btn"),
    finalBtnLabel: document.getElementById("final-btn-label"),
    finalCard: document.getElementById("final-card"),
    finalBadge: document.getElementById("final-badge"),
    finalClosingTitle: document.getElementById("final-closing-title"),
    finalClosingMessage: document.getElementById("final-closing-message"),
    finalClosingNote: document.getElementById("final-closing-note"),
    wishesChips: document.getElementById("wishes-chips"),
    celebrateMoreBtn: document.getElementById("celebrate-more-btn"),
    replayGiftBtn: document.getElementById("replay-gift-btn"),
    replayGiftLabel: document.getElementById("replay-gift-label"),

    // Footer & Utilities
    footerText: document.getElementById("footer-text"),
    footerTopBtn: document.getElementById("footer-top-btn"),
    footerTopLabel: document.getElementById("footer-top-label"),
    backToTop: document.getElementById("back-to-top"),
    musicToggle: document.getElementById("music-toggle"),
    musicLabel: document.getElementById("music-label"),
  };

  /* --------------------------------------------------------------------------
   * 1. APPLY THEME & CONTENT FROM BIRTHDAY_CONFIG
   * -------------------------------------------------------------------------- */
  function applyThemeAndContent() {
    const c = BIRTHDAY_CONFIG;
    const root = document.documentElement;

    // Theme colors
    root.style.setProperty("--color-pink", c.themeColors.pink);
    root.style.setProperty("--color-pink-deep", c.themeColors.pinkDeep);
    root.style.setProperty("--color-pink-soft", c.themeColors.pinkSoft);
    root.style.setProperty("--color-lavender", c.themeColors.lavender);
    root.style.setProperty("--color-lavender-deep", c.themeColors.lavenderDeep);
    root.style.setProperty("--color-lavender-soft", c.themeColors.lavenderSoft);
    root.style.setProperty("--color-cream", c.themeColors.cream);
    root.style.setProperty("--color-gold", c.themeColors.gold);
    root.style.setProperty("--color-ink", c.themeColors.ink);

    document.title = `Happy Birthday, ${c.recipientName}!`;
    dom.navBrandName.textContent = `For ${c.nickname}`;

    // Opening
    dom.openingEyebrow.textContent = c.opening.eyebrow;
    dom.openingTitle.textContent = c.opening.title;
    dom.openingSubtitle.textContent = c.opening.subtitle;
    dom.openBtnLabel.textContent = c.opening.buttonText;
    dom.envelopeDateTag.textContent = c.shortDate;
    dom.envelopeRecipientName.textContent = c.recipientName;

    // Hero
    dom.heroDateBadge.textContent = c.birthDate;
    dom.heroAgeBadge.textContent = `Turning ${c.age}`;
    dom.heroGreeting.textContent = c.hero.greeting;
    dom.heroName.textContent = c.recipientName;

    // Cake
    dom.cakeTitle.textContent = c.cake.title;
    dom.cakeSubtitle.textContent = c.cake.subtitle;
    dom.blowBtnLabel.textContent = c.cake.blowButton;
    dom.relightBtnLabel.textContent = c.cake.relightButton;
    dom.wishTitle.textContent = c.cake.wishTitle;
    dom.wishMessage.textContent = c.cake.wishMessage;
    dom.wishInput.placeholder = c.cake.wishPlaceholder;

    // Special Message
    dom.messageLabel.textContent = c.specialMessage.label;
    dom.messageTitle.textContent = c.specialMessage.title;
    dom.cardDateLabel.textContent = c.birthDate;
    dom.cardRecipientName.textContent = c.recipientName;
    dom.messageParagraphs.innerHTML = "";
    c.specialMessage.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      dom.messageParagraphs.appendChild(p);
    });
    dom.messageClosingLine.textContent = c.specialMessage.closingLine;
    dom.messageSignature.textContent = c.senderName;
    dom.cardHint.textContent = c.specialMessage.cardHint;

    // Gallery
    dom.galleryLabel.textContent = c.gallery.label;
    dom.galleryTitle.textContent = c.gallery.title;
    dom.gallerySubtitle.textContent = c.gallery.subtitle;
    renderGallery(c.photos);

    // Finale
    dom.finaleLabel.textContent = c.finale.label;
    dom.finaleTitle.textContent = c.finale.title;
    dom.finaleSubtitle.textContent = c.finale.subtitle;
    dom.finalBtnLabel.textContent = c.finale.buttonText;
    dom.replayGiftLabel.textContent = c.finale.replayButton;
    dom.finalBadge.textContent = `${c.finale.surpriseBadge} ${c.recipientName}`;
    dom.finalClosingTitle.textContent = c.finale.closingTitle;
    dom.finalClosingMessage.textContent = c.finale.closingMessage;
    dom.finalClosingNote.textContent = c.finale.closingNote;

    dom.wishesChips.innerHTML = "";
    c.finale.wishesChips.forEach((chipText) => {
      const chip = document.createElement("span");
      chip.className = "wish-chip";
      chip.textContent = chipText;
      dom.wishesChips.appendChild(chip);
    });

    // Footer & music labels
    dom.footerText.textContent = c.footer.text;
    dom.footerTopLabel.textContent = c.footer.backToTop;
    dom.musicLabel.textContent = c.music.labelOff;

    // Configure optional external audio file
    if (c.music.src && c.music.src.trim() !== "") {
      dom.bgAudio.src = c.music.src.trim();
      dom.bgAudio.volume = Math.min(1, Math.max(0, c.music.volume));
    }
  }

  /* --------------------------------------------------------------------------
   * 2. AMBIENT SPARKLES & AUTO-FLOATING PASTEL BALLOONS
   * -------------------------------------------------------------------------- */
  function createSparkles() {
    const colors = ["#ffffff", "#ffd6e6", "#dfd1fc", "#ffe7a8"];
    const dotCount = window.innerWidth < 680 ? 14 : 24;

    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement("span");
      dot.className = "sparkle-dot";
      const size = (Math.random() * 4 + 2.5).toFixed(1);
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.top = `${(Math.random() * 100).toFixed(1)}%`;
      dot.style.background = colors[i % colors.length];
      dot.style.setProperty("--dur", `${(Math.random() * 3 + 3).toFixed(1)}s`);
      dot.style.setProperty("--delay", `${(Math.random() * 4).toFixed(1)}s`);
      dom.bgSparkles.appendChild(dot);
    }
  }

  function createFloatingBalloons() {
    if (dom.bgBalloons.children.length > 0) return;

    const palette = [
      ["#ffc2d7", "#ec81aa"],
      ["#e1d3fc", "#ac92e8"],
      ["#ffe3b8", "#f3ba6d"],
      ["#ffd4e5", "#f09bc0"],
      ["#d2e8dc", "#97c9ad"],
    ];

    const count = window.innerWidth < 680 ? 6 : 10;

    for (let i = 0; i < count; i++) {
      const [light, deep] = palette[i % palette.length];
      const wrapper = document.createElement("div");
      wrapper.className = "floating-balloon";
      wrapper.style.setProperty("--x", `${Math.round((i / count) * 90 + Math.random() * 8)}%`);
      wrapper.style.setProperty("--size", `${Math.round(38 + Math.random() * 26)}px`);
      wrapper.style.setProperty("--dur", `${(16 + Math.random() * 12).toFixed(1)}s`);
      wrapper.style.setProperty("--delay", `${(-Math.random() * 16).toFixed(1)}s`);

      const gradId = `fbGrad-${i}`;
      wrapper.innerHTML = `
        <svg viewBox="0 0 64 112" aria-hidden="true">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="${light}"/>
              <stop offset="100%" stop-color="${deep}"/>
            </linearGradient>
          </defs>
          <path d="M32 68 Q26 88 34 110" fill="none" stroke="rgba(168,132,162,0.55)" stroke-width="1.6" stroke-linecap="round"/>
          <ellipse cx="32" cy="34" rx="25" ry="30" fill="url(#${gradId})"/>
          <ellipse cx="22" cy="22" rx="6" ry="11" transform="rotate(18 22 22)" fill="#ffffff" opacity="0.45"/>
          <polygon points="28,63 36,63 32,69" fill="${deep}"/>
        </svg>`;
      dom.bgBalloons.appendChild(wrapper);
    }
  }

  /* --------------------------------------------------------------------------
   * 3. CANVAS CONFETTI ENGINE (RIBBONS, CIRCLES & HEARTS)
   * -------------------------------------------------------------------------- */
  const confetti = {
    ctx: dom.confettiCanvas.getContext("2d"),
    particles: [],
    rafId: null,
    colors: ["#f69ec0", "#e26f9b", "#c8b3f5", "#9478d6", "#ffd479", "#ffeed9", "#9fd8be"],

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      dom.confettiCanvas.width = window.innerWidth * dpr;
      dom.confettiCanvas.height = window.innerHeight * dpr;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    },

    burst({ x = 0.5, y = 0.35, count = 85, spread = 120, velocity = 11 } = {}) {
      const originX = window.innerWidth * x;
      const originY = window.innerHeight * y;
      const shapes = ["rect", "circle", "heart"];

      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + ((Math.random() - 0.5) * spread * Math.PI) / 180;
        const speed = velocity * (0.45 + Math.random() * 0.9);
        this.particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 3,
          vy: Math.sin(angle) * speed - Math.random() * 2.5,
          size: 5 + Math.random() * 7,
          color: this.colors[Math.floor(Math.random() * this.colors.length)],
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.22,
          gravity: 0.22 + Math.random() * 0.12,
          drag: 0.985,
          life: 1,
          decay: 0.006 + Math.random() * 0.006,
        });
      }

      if (!this.rafId) {
        this.animate();
      }
    },

    drawHeart(ctx, size) {
      const s = size * 0.55;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.45);
      ctx.bezierCurveTo(-s * 1.4, -s * 0.55, -s * 0.8, -s * 1.65, 0, -s * 0.55);
      ctx.bezierCurveTo(s * 0.8, -s * 1.65, s * 1.4, -s * 0.55, 0, s * 0.45);
      ctx.closePath();
      ctx.fill();
    },

    animate() {
      const { ctx } = this;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      this.particles = this.particles.filter((p) => p.life > 0.02 && p.y < window.innerHeight + 60);

      for (const p of this.particles) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.life -= p.decay;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.58);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          this.drawHeart(ctx, p.size);
        }
        ctx.restore();
      }

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(() => this.animate());
      } else {
        this.rafId = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    },
  };

  confetti.resize();
  window.addEventListener("resize", () => confetti.resize());
  window.addEventListener("orientationchange", () => setTimeout(() => confetti.resize(), 120));

  /* --------------------------------------------------------------------------
   * 4. MUSIC CONTROLLER (EXTERNAL MP3 + BUILT-IN WEB AUDIO MUSIC BOX)
   * -------------------------------------------------------------------------- */
  const musicController = {
    isPlaying: false,
    audioCtx: null,
    synthTimer: null,
    noteIndex: 0,

    // Romantic music-box melody: "Happy Birthday" in F major (freq Hz, beats)
    melody: [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 2],
      [466.16, 0.75], [466.16, 0.25], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.5],
      [0, 1.0],
    ],

    updateUI() {
      dom.musicToggle.classList.toggle("is-playing", this.isPlaying);
      dom.musicToggle.setAttribute("aria-pressed", String(this.isPlaying));
      dom.musicLabel.textContent = this.isPlaying
        ? BIRTHDAY_CONFIG.music.labelOn
        : BIRTHDAY_CONFIG.music.labelOff;
    },

    playMusicBoxNote(freq, durationSec) {
      if (!this.audioCtx || freq === 0) return;

      const now = this.audioCtx.currentTime;
      const master = this.audioCtx.createGain();
      const volume = Math.min(0.4, BIRTHDAY_CONFIG.music.volume * 0.55);

      // Soft celesta / music box shimmer (fundamental + subtle octave harmonic)
      const osc1 = this.audioCtx.createOscillator();
      const osc2 = this.audioCtx.createOscillator();
      const overtoneGain = this.audioCtx.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.setValueAtTime(0.14, now);

      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.65);

      osc1.connect(master);
      osc2.connect(overtoneGain);
      overtoneGain.connect(master);
      master.connect(this.audioCtx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + durationSec + 0.7);
      osc2.stop(now + durationSec + 0.7);
    },

    scheduleNextNote() {
      if (!this.isPlaying) return;
      const [freq, beats] = this.melody[this.noteIndex];
      const tempoMs = 540;
      const durationMs = beats * tempoMs;

      this.playMusicBoxNote(freq, durationMs / 1000);
      this.noteIndex = (this.noteIndex + 1) % this.melody.length;

      this.synthTimer = setTimeout(() => this.scheduleNextNote(), durationMs);
    },

    startSynth() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextClass();
      }
      if (this.audioCtx.state === "suspended") {
        this.audioCtx.resume().catch(() => {});
      }

      clearTimeout(this.synthTimer);
      this.isPlaying = true;
      this.updateUI();
      this.scheduleNextNote();
    },

    stopSynth() {
      clearTimeout(this.synthTimer);
      this.synthTimer = null;
      this.isPlaying = false;
      this.updateUI();
    },

    async start() {
      const hasExternalSrc = Boolean(BIRTHDAY_CONFIG.music.src && BIRTHDAY_CONFIG.music.src.trim());
      if (hasExternalSrc) {
        try {
          await dom.bgAudio.play();
          this.isPlaying = true;
          this.updateUI();
          return;
        } catch {
          // Graceful fallback to built-in music box if file unavailable/blocked
          this.startSynth();
          return;
        }
      }
      this.startSynth();
    },

    stop() {
      if (dom.bgAudio.getAttribute("src")) {
        dom.bgAudio.pause();
      }
      this.stopSynth();
    },

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
    },
  };

  dom.musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    musicController.toggle();
  });

  /* --------------------------------------------------------------------------
   * 5. MINI HEART EFFECT (SCREEN TAP & SPECIAL CARD)
   * -------------------------------------------------------------------------- */
  const heartColors = ["#ec7ba6", "#f5a4c2", "#a98ee2", "#f5b874", "#e26f9b"];

  function spawnHeart(x, y, large = false) {
    const heart = document.createElement("span");
    heart.className = "tap-heart";
    const size = large ? 18 + Math.random() * 12 : 12 + Math.random() * 8;
    const driftX = (Math.random() - 0.5) * (large ? 90 : 48);
    const rot = (Math.random() - 0.5) * 44;

    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;
    heart.style.setProperty("--heart-color", heartColors[Math.floor(Math.random() * heartColors.length)]);
    heart.style.setProperty("--hx", `${driftX.toFixed(0)}px`);
    heart.style.setProperty("--hrot", `${rot.toFixed(0)}deg`);
    heart.style.setProperty("--dur", `${(0.95 + Math.random() * 0.45).toFixed(2)}s`);

    heart.innerHTML = `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;

    dom.heartLayer.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }

  document.addEventListener("click", (e) => {
    // Avoid doubling hearts if user clicked directly on the special card (handled separately)
    if (e.target.closest("#special-card")) return;
    if (e.target.closest("#lightbox")) return;
    spawnHeart(e.clientX, e.clientY, false);
  });

  function burstHeartsOnCard(e) {
    const rect = dom.specialCard.getBoundingClientRect();
    const cx = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
    const cy = e && e.clientY ? e.clientY : rect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const offsetX = (Math.random() - 0.5) * 44;
        const offsetY = (Math.random() - 0.5) * 24;
        spawnHeart(cx + offsetX, cy + offsetY, true);
      }, i * 55);
    }
  }

  dom.specialCard.addEventListener("click", burstHeartsOnCard);
  dom.specialCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      burstHeartsOnCard();
    }
  });

  /* --------------------------------------------------------------------------
   * 6. TYPING TEXT ANIMATION
   * -------------------------------------------------------------------------- */
  let typingTimer = null;

  function startTypingAnimation() {
    clearTimeout(typingTimer);
    const messages = BIRTHDAY_CONFIG.hero.typingMessages;
    let msgIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    const typeLoop = () => {
      const current = messages[msgIdx];
      if (!isDeleting) {
        charIdx++;
        dom.typingText.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          // Hold on the final sentence without erasing if it's the last one
          if (msgIdx === messages.length - 1) return;
          isDeleting = true;
          typingTimer = setTimeout(typeLoop, 2200);
          return;
        }
        const delay = /[.,!?]/.test(current[charIdx - 1]) ? 120 : 30 + Math.random() * 24;
        typingTimer = setTimeout(typeLoop, delay);
      } else {
        charIdx--;
        dom.typingText.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          msgIdx = (msgIdx + 1) % messages.length;
          typingTimer = setTimeout(typeLoop, 320);
          return;
        }
        typingTimer = setTimeout(typeLoop, 18);
      }
    };

    dom.typingText.textContent = "";
    typingTimer = setTimeout(typeLoop, 450);
  }

  dom.replayTypingBtn.addEventListener("click", startTypingAnimation);

  /* --------------------------------------------------------------------------
   * 7. BAGIAN 1: OPENING ENVELOPE TRANSITION
   * -------------------------------------------------------------------------- */
  let hasOpened = false;

  function openSurprise() {
    if (hasOpened) return;
    hasOpened = true;

    dom.envelopeTrigger.classList.add("is-open");
    dom.openSurpriseBtn.disabled = true;

    if (BIRTHDAY_CONFIG.music.autoStartOnOpen) {
      musicController.start();
    }

    // Sweet opening confetti burst
    setTimeout(() => {
      confetti.burst({ x: 0.5, y: 0.48, count: 65, spread: 110, velocity: 10 });
    }, 360);

    // Transition smoothly to main interactive experience
    setTimeout(() => {
      dom.opening.classList.add("is-closing");
      dom.body.classList.remove("is-locked");
      dom.mainExperience.classList.add("is-visible");
      dom.mainExperience.setAttribute("aria-hidden", "false");
      dom.topNav.classList.add("is-visible");
      dom.bgBalloons.classList.add("is-visible");
      createFloatingBalloons();
      window.scrollTo({ top: 0, behavior: "instant" });

      // Reveal hero items immediately & start typing
      document.querySelectorAll("#hero .reveal").forEach((el) => el.classList.add("is-revealed"));
      startTypingAnimation();

      // Secondary celebratory bursts from both corners
      setTimeout(() => {
        confetti.burst({ x: 0.22, y: 0.55, count: 48, spread: 80, velocity: 11 });
        confetti.burst({ x: 0.78, y: 0.55, count: 48, spread: 80, velocity: 11 });
      }, 280);
    }, 1150);
  }

  dom.openSurpriseBtn.addEventListener("click", openSurprise);
  dom.envelopeTrigger.addEventListener("click", openSurprise);
  dom.envelopeTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openSurprise();
    }
  });

  /* --------------------------------------------------------------------------
   * 8. BAGIAN 3: INTERACTIVE BIRTHDAY CAKE & CANDLES
   * -------------------------------------------------------------------------- */
  let candlesBlown = false;

  function blowOutCandles() {
    if (candlesBlown) return;
    candlesBlown = true;

    dom.cakeStage.classList.add("is-blown");
    dom.candles.forEach((candle, idx) => {
      setTimeout(() => candle.classList.add("is-out"), idx * 140);
    });

    setTimeout(() => {
      dom.cakeWish.classList.add("is-visible");
      dom.blowBtn.classList.add("hidden");
      dom.relightBtn.classList.remove("hidden");

      const rect = dom.cakeStage.getBoundingClientRect();
      const originX = (rect.left + rect.width / 2) / window.innerWidth;
      const originY = Math.max(0.25, Math.min(0.65, (rect.top + 110) / window.innerHeight));
      confetti.burst({ x: originX, y: originY, count: 100, spread: 135, velocity: 12 });
    }, 480);
  }

  function relightCandles() {
    candlesBlown = false;
    dom.cakeStage.classList.remove("is-blown");
    dom.candles.forEach((candle) => candle.classList.remove("is-out"));
    dom.cakeWish.classList.remove("is-visible");
    dom.relightBtn.classList.add("hidden");
    dom.blowBtn.classList.remove("hidden");
  }

  dom.blowBtn.addEventListener("click", blowOutCandles);
  dom.cakeInteractive.addEventListener("click", () => {
    if (!candlesBlown) {
      blowOutCandles();
    } else {
      relightCandles();
    }
  });
  dom.relightBtn.addEventListener("click", relightCandles);

  // Restore saved secret wish if available
  const WISH_STORAGE_KEY = "birthday_secret_wish_v1";
  try {
    const saved = localStorage.getItem(WISH_STORAGE_KEY);
    if (saved) {
      dom.wishSavedNote.textContent = `Harapan tersimpan: "${saved}"`;
      dom.wishSavedNote.classList.remove("hidden");
    }
  } catch {
    // Ignore storage restriction on file:// or private mode
  }

  dom.wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const wish = dom.wishInput.value.trim();
    if (!wish) return;

    try {
      localStorage.setItem(WISH_STORAGE_KEY, wish);
    } catch {
      // Ignore storage error gracefully
    }

    dom.wishSavedNote.textContent = `Harapanmu sudah disimpan: "${wish}" — semoga segera terkabul!`;
    dom.wishSavedNote.classList.remove("hidden");
    dom.wishInput.value = "";
    confetti.burst({ x: 0.5, y: 0.55, count: 38, spread: 90, velocity: 9 });
  });

  /* --------------------------------------------------------------------------
   * 9. BAGIAN 5: GALERI KENANGAN & LIGHTBOX MODAL
   * -------------------------------------------------------------------------- */
  let currentPhotoIndex = 0;

  function renderGallery(photos) {
    dom.galleryGrid.innerHTML = "";
    photos.forEach((photo, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "polaroid reveal";
      card.style.setProperty("--tilt", `${photo.tilt ?? 0}deg`);
      card.style.setProperty("--tape-rot", `${(index % 2 === 0 ? -1 : 1) * (1.5 + (index % 3))}deg`);
      card.setAttribute("aria-label", `Buka foto ${photo.title}`);

      const tape = document.createElement("span");
      tape.className = "polaroid__tape";
      tape.setAttribute("aria-hidden", "true");

      const frame = document.createElement("div");
      frame.className = "polaroid__frame";

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.title;
      img.loading = "lazy";

      const overlay = document.createElement("div");
      overlay.className = "polaroid__overlay";
      overlay.innerHTML = `<span class="polaroid__zoom-pill">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
        </svg>Lihat Foto</span>`;

      frame.append(img, overlay);

      const info = document.createElement("div");
      info.className = "polaroid__info";
      const dateEl = document.createElement("span");
      dateEl.className = "polaroid__date";
      dateEl.textContent = photo.date;
      const titleEl = document.createElement("span");
      titleEl.className = "polaroid__title";
      titleEl.textContent = photo.title;
      info.append(dateEl, titleEl);

      card.append(tape, frame, info);
      card.addEventListener("click", () => openLightbox(index));
      dom.galleryGrid.appendChild(card);
    });
  }

  function updateLightbox() {
    const photos = BIRTHDAY_CONFIG.photos;
    const photo = photos[currentPhotoIndex];
    if (!photo) return;

    dom.lightboxImg.src = photo.src;
    dom.lightboxImg.alt = photo.title;
    dom.lightboxDate.textContent = photo.date;
    dom.lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;
    dom.lightboxTitle.textContent = photo.title;
    dom.lightboxCaption.textContent = photo.caption;
  }

  function openLightbox(index) {
    currentPhotoIndex = index;
    updateLightbox();
    dom.lightbox.classList.add("is-open");
    dom.lightbox.setAttribute("aria-hidden", "false");
    dom.body.classList.add("lightbox-open");
    dom.lightboxClose.focus();
  }

  function closeLightbox() {
    dom.lightbox.classList.remove("is-open");
    dom.lightbox.setAttribute("aria-hidden", "true");
    dom.body.classList.remove("lightbox-open");
  }

  function stepLightbox(delta) {
    const total = BIRTHDAY_CONFIG.photos.length;
    currentPhotoIndex = (currentPhotoIndex + delta + total) % total;
    updateLightbox();
  }

  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  dom.lightboxNext.addEventListener("click", () => stepLightbox(1));
  dom.lightbox.querySelector("[data-close-lightbox]").addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (!dom.lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Touch swipe inside lightbox
  let touchStartX = 0;
  dom.lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  dom.lightbox.addEventListener(
    "touchend",
    (e) => {
      const diff = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 48) {
        stepLightbox(diff > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  /* --------------------------------------------------------------------------
   * 10. BAGIAN 6: INTERACTIVE GIFT BOX FINALE
   * -------------------------------------------------------------------------- */
  let giftOpened = false;

  function triggerFinaleConfetti() {
    confetti.burst({ x: 0.5, y: 0.58, count: 95, spread: 130, velocity: 13 });
    setTimeout(() => {
      confetti.burst({ x: 0.25, y: 0.45, count: 55, spread: 95, velocity: 12 });
      confetti.burst({ x: 0.75, y: 0.45, count: 55, spread: 95, velocity: 12 });
    }, 240);
  }

  function openGiftBox() {
    if (giftOpened) {
      triggerFinaleConfetti();
      return;
    }
    giftOpened = true;
    dom.giftBox.classList.add("is-open");
    dom.giftStage.classList.add("is-opened");
    dom.finalSurpriseBtn.classList.add("hidden");

    triggerFinaleConfetti();

    setTimeout(() => {
      dom.finalCard.classList.add("is-visible");
      dom.finalCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 340);
  }

  function resetGiftBox() {
    giftOpened = false;
    dom.giftBox.classList.remove("is-open");
    dom.giftStage.classList.remove("is-opened");
    dom.finalCard.classList.remove("is-visible");
    dom.finalSurpriseBtn.classList.remove("hidden");
  }

  dom.giftBox.addEventListener("click", openGiftBox);
  dom.finalSurpriseBtn.addEventListener("click", openGiftBox);
  dom.celebrateMoreBtn.addEventListener("click", triggerFinaleConfetti);
  dom.replayGiftBtn.addEventListener("click", resetGiftBox);

  /* --------------------------------------------------------------------------
   * 11. SCROLL REVEAL, ACTIVE NAV HIGHLIGHT & BACK TO TOP
   * -------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  function observeReveals() {
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));
  }

  const sections = document.querySelectorAll("main section[id]");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        dom.navLinks.forEach((link) => {
          link.classList.toggle("active", link.dataset.section === id);
        });
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // Back to top visibility & handlers
  window.addEventListener(
    "scroll",
    () => {
      dom.backToTop.classList.toggle("is-visible", window.scrollY > 420);
    },
    { passive: true }
  );

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  dom.backToTop.addEventListener("click", scrollToTop);
  dom.footerTopBtn.addEventListener("click", scrollToTop);

  /* --------------------------------------------------------------------------
   * 12. BOOTSTRAP
   * -------------------------------------------------------------------------- */
  applyThemeAndContent();
  createSparkles();
  observeReveals();

  // Brief graceful loading screen dismissal
  setTimeout(() => {
    dom.loader.classList.add("is-done");
  }, 550);
});

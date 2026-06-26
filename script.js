const translations = {
  zh: {
    brand: "沛羽的電子名片",
    navAbout: "關於",
    navStory: "事蹟",
    navContact: "聯絡",
    eyebrow: "ENTP / 牡羊座 / 朋友收集家",
    heroTitle: "陳沛羽",
    heroSubtitle: "目標是和所有可愛人類交朋友！",
    ctaContact: "一起聊天",
    ctaExplore: "看看戰績",
    specName: "姓名：陳沛羽",
    specMbti: "MBTI：ENTP",
    specZodiac: "星座：牡羊座",
    specMode: "模式：高速社交",
    ticker1: "長笛練習中",
    ticker2: "小說補給站",
    ticker3: "動漫雷達開啟",
    ticker4: "可愛人類歡迎靠近",
    aboutEyebrow: "About me",
    aboutTitle: "像一台亮到會發光的小型雷達。",
    introTitle: "自我介紹",
    introText: "陳沛羽是一位正在把生活過成冒險章節的人。擅長把普通對話變成辯論，把初次見面變成朋友，把空白行程變成小說、動漫與長笛聲交錯的奇妙下午。",
    fluteTitle: "吹長笛",
    fluteText: "喜歡清亮、有呼吸感的旋律，夢想在校園角落吹出自己的登場 BGM。",
    novelTitle: "看小說",
    novelText: "偏好奇幻、推理和角色很會講話的故事，書籤永遠不夠用。",
    animeTitle: "看動漫",
    animeText: "熱愛中二、熱血、奇妙姿勢與突然變強的瞬間，JOJO 能量常駐。",
    storyEyebrow: "Achievements",
    storyTitle: "人生履歷，目前正在高速更新。",
    achievement1Title: "考上北醫藥學系",
    achievement1Text: "以穩定輸出與好奇心穿越考試迷霧，正式解鎖藥學系新地圖。",
    achievement2Title: "國高中六年全勤",
    achievement2Text: "持續登入 2190 天等級的毅力，連鬧鐘都想頒獎。",
    achievement3Title: "社交雷達常開",
    achievement3Text: "可以從一個動漫梗聊到人生哲學，再順手交換 IG。",
    contactEyebrow: "Contact",
    contactTitle: "把朋友申請送過來吧。",
    contactText: "歡迎聊小說、動漫、長笛、藥學系想像，或任何今天突然覺得很可愛的小事。",
    emailLabel: "Email",
    phoneLabel: "Phone"
  },
  en: {
    brand: "Pei-Yu's Card",
    navAbout: "About",
    navStory: "Story",
    navContact: "Contact",
    eyebrow: "ENTP / Aries / Friend Collector",
    heroTitle: "Chen Pei-Yu",
    heroSubtitle: "Her goal is to befriend every adorable human.",
    ctaContact: "Say hello",
    ctaExplore: "See the wins",
    specName: "Name: Chen Pei-Yu",
    specMbti: "MBTI: ENTP",
    specZodiac: "Zodiac: Aries",
    specMode: "Mode: High-speed social",
    ticker1: "Flute practice",
    ticker2: "Novel supply station",
    ticker3: "Anime radar online",
    ticker4: "Cute humans welcome",
    aboutEyebrow: "About me",
    aboutTitle: "A tiny radar bright enough to glow.",
    introTitle: "Profile",
    introText: "Chen Pei-Yu turns daily life into adventure chapters. She can make a normal chat become a debate, a first meeting become friendship, and a free afternoon become novels, anime, and flute melodies.",
    fluteTitle: "Flute",
    fluteText: "She loves bright melodies with breath and dreams of playing her own entrance theme on campus.",
    novelTitle: "Novels",
    novelText: "Fantasy, mystery, and talkative characters are her favorite fuel. Bookmarks are never enough.",
    animeTitle: "Anime",
    animeText: "She adores dramatic energy, heroic momentum, iconic poses, and sudden power-ups. JOJO mode is always on.",
    storyEyebrow: "Achievements",
    storyTitle: "A life resume, currently updating at top speed.",
    achievement1Title: "Admitted to TMU Pharmacy",
    achievement1Text: "She crossed the exam fog with steady output and curiosity, unlocking a new pharmacy-school map.",
    achievement2Title: "Perfect attendance for six years",
    achievement2Text: "Six years of showing up with legendary consistency. Even the alarm clock wants to hand her a trophy.",
    achievement3Title: "Social radar always on",
    achievement3Text: "She can go from one anime reference to life philosophy, then casually exchange IG handles.",
    contactEyebrow: "Contact",
    contactTitle: "Send the friend request over.",
    contactText: "Open to novels, anime, flute, pharmacy-school dreams, or any tiny cute thing that happened today.",
    emailLabel: "Email",
    phoneLabel: "Phone"
  }
};

const root = document.documentElement;
const languageButton = document.querySelector("#languageToggle");
const themeButton = document.querySelector("#themeToggle");
const langLabel = document.querySelector("[data-lang-label]");
let currentLanguage = localStorage.getItem("language") || "zh";

function applyLanguage(language) {
  currentLanguage = language;
  root.lang = language === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[language][key];
  });
  langLabel.textContent = language === "zh" ? "EN" : "中";
  localStorage.setItem("language", language);

  if (window.gsap) {
    gsap.fromTo("[data-i18n]", { y: 10, opacity: 0.35 }, {
      y: 0,
      opacity: 1,
      duration: 0.35,
      stagger: 0.008,
      ease: "power2.out"
    });
  }
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
}

languageButton.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

themeButton.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "light" ? "dark" : "light");
});

applyTheme(localStorage.getItem("theme") || "dark");
applyLanguage(currentLanguage);

window.addEventListener("load", () => {
  if (!window.gsap) return;

  gsap.from(".site-header", {
    y: -30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".hero-copy > *", {
    y: 46,
    opacity: 0,
    duration: 0.9,
    stagger: 0.1,
    ease: "power3.out"
  });

  gsap.from(".profile-device", {
    rotateX: 16,
    rotateY: -18,
    y: 40,
    opacity: 0,
    duration: 1.1,
    ease: "expo.out"
  });

  gsap.to(".jojo-word", {
    x: "random(-12, 12)",
    y: "random(-10, 10)",
    rotate: "random(-16, 14)",
    duration: 0.16,
    repeat: -1,
    yoyo: true,
    ease: "steps(2)"
  });

  const revealItems = gsap.utils.toArray(".trait-card, .timeline-item, .contact-card");
  const reveal = (item) => {
    gsap.from(item, {
      opacity: 0,
      y: 46,
      scale: 0.96,
      duration: 0.75,
      ease: "power3.out"
    });
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.24 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach(reveal);
  }
});

document.querySelector(".profile-device").addEventListener("pointermove", (event) => {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.transform = `rotateY(${x * 10}deg) rotateX(${y * -10}deg)`;
});

document.querySelector(".profile-device").addEventListener("pointerleave", (event) => {
  event.currentTarget.style.transform = "";
});

const canvas = document.querySelector("#starfield");
const context = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  particles = Array.from({ length: Math.min(110, Math.floor(window.innerWidth / 9)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 2.4 + 0.4,
    speed: Math.random() * 0.45 + 0.15,
    hue: Math.random() > 0.5 ? 192 : 315
  }));
}

function drawParticles() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach((particle) => {
    particle.y += particle.speed;
    particle.x += Math.sin(particle.y * 0.012) * 0.25;
    if (particle.y > window.innerHeight + 10) {
      particle.y = -10;
      particle.x = Math.random() * window.innerWidth;
    }

    context.beginPath();
    context.fillStyle = `hsla(${particle.hue}, 90%, 68%, 0.55)`;
    context.shadowColor = `hsla(${particle.hue}, 90%, 68%, 0.75)`;
    context.shadowBlur = 12;
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);

// Firebase'deki ürün görselleri açılamadığında yerine temsili bir fotoğraf koyar
// ve üzerine "Temsili görsel" etiketi ekler. Firebase görselleri yeniden açılınca
// bu dosya kendiliğinden devre dışı kalır (hata olmadığı için hiçbir şey yapmaz).
// Fotoğraflar: Unsplash (ücretsiz lisans).

const IDS = [
  '1761156254622-7b66649b1f69',
  '1699570044524-71dc1eb56094',
  '1736612760947-3e4edc010883',
  '1786455588116-478f9a09145a',
  '1700561571063-4bba423af442',
  '1594531427175-354aa438dc90',
  '1696254794991-81d577901680',
  '1599153033674-43ec058439e9',
  '1652512273340-8ab75fbf5c74',
  '1728609856611-87b7942c5ae4',
  '1598240087583-2f610faf1eaf',
  '1595378426340-19a317b875e3',
];

const pick = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return IDS[h % IDS.length];
};

const style = document.createElement('style');
style.textContent =
  '[data-temsili]::after{content:"Temsili görsel";position:absolute;left:10px;bottom:10px;z-index:5;' +
  'font:600 10px/1 system-ui,-apple-system,sans-serif;letter-spacing:.08em;text-transform:uppercase;' +
  'color:#fff;background:rgba(0,0,0,.55);padding:5px 8px;border-radius:999px;pointer-events:none}';
document.head.appendChild(style);

document.addEventListener(
  'error',
  (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement)) return;
    const src = img.getAttribute('src') || '';
    if (!src.includes('firebasestorage.googleapis.com')) return;
    img.dataset.orijinal = src;
    img.src = `https://images.unsplash.com/photo-${pick(src)}?auto=format&fit=crop&w=800&h=1067&q=70`;
    const p = img.parentElement;
    if (p && p.offsetWidth >= 120 && !p.hasAttribute('data-temsili')) {
      if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
      p.setAttribute('data-temsili', '');
    }
  },
  true
);

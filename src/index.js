// Ana sayfa artık public/index.html içindeki "sonsuz duvar" (public/duvar/).
// Yönetim paneli luuzposter.com/#yonetim adresinde açılır.
const vitrin = document.getElementById('duvar');
const yonetim = () => window.location.hash === '#yonetim';

if (!vitrin || yonetim()) {
  if (vitrin) {
    vitrin.remove();
    document.documentElement.style.cssText = 'height:auto;overflow:auto';
    document.body.style.cssText = 'height:auto;overflow:auto;background:#fff';
  }
  import('./eski').then((m) => m.default(yonetim()));
}
window.addEventListener('hashchange', () => {
  if (yonetim()) window.location.reload();
});

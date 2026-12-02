// Standalone preview, without React or external dependencies.
const previewStack = document.querySelector('#project-stack');
const previewSlots = [...previewStack.querySelectorAll('.preview-slot')];
const staticLayout = matchMedia('(max-width: 850px), (max-height: 780px), (prefers-reduced-motion: reduce)');
let pendingFrame = false;

function updatePreview() {
  pendingFrame = false;
  if (!previewStack.querySelector('.preview-slot')) return;
  previewSlots.forEach((slot, index) => {
    const card = slot.firstElementChild;
    let depth = 0;
    if (!staticLayout.matches) {
      for (const next of previewSlots.slice(index + 1)) {
        const overlap = slot.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
        depth += Math.max(0, Math.min(1, overlap / slot.offsetHeight));
      }
    }
    card.style.transform = `scale(${Math.max(0.85, 1 - depth * 0.03)})`;
    card.style.filter = `brightness(${Math.pow(0.85, depth)})`;
  });
}

function schedulePreview() {
  if (!pendingFrame) {
    pendingFrame = true;
    requestAnimationFrame(updatePreview);
  }
}

window.addEventListener('scroll', schedulePreview, {passive: true});
window.addEventListener('resize', schedulePreview);
staticLayout.addEventListener('change', schedulePreview);
updatePreview();

// Open project images in an accessible modal dialog.
const lightbox = document.getElementById('lightbox');
const largeImage = document.getElementById('large');

document.querySelectorAll('.zoom').forEach((button) => {
  button.addEventListener('click', () => {
    const image = button.querySelector('img');
    largeImage.src = image.src;
    largeImage.alt = image.alt;
    lightbox.showModal();
  });
});

document.getElementById('close').addEventListener('click', () => {
  lightbox.close();
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

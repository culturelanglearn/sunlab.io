(() => {
  const page = document.querySelector('.lab-life');
  const dialog = page.querySelector('dialog');
  if (typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('.large-photo');
  const caption = dialog.querySelector('.photo-caption');
  const controls = dialog.querySelector('.photo-controls');
  let photos = [];
  let index = 0;

  function showPhoto(position) {
    index = (position + photos.length) % photos.length;
    const link = photos[index];
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.nextElementSibling.textContent;
    controls.style.display = photos.length > 1 ? '' : 'none';
  }

  page.querySelectorAll('.event-gallery').forEach(gallery => {
    const links = Array.from(gallery.querySelectorAll('figure a'));
    links.forEach((link, position) => {
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        photos = links;
        showPhoto(position);
        dialog.showModal();
      });
    });
  });

  dialog.querySelector('.close-photo').onclick = () => dialog.close();
  dialog.querySelector('.previous-photo').onclick = () => showPhoto(index - 1);
  dialog.querySelector('.next-photo').onclick = () => showPhoto(index + 1);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(index + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeBtn = document.getElementById('closeBtn');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  let currentIndex = 0;
  let currentImages = [];

  // Filter functionality
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const category = button.getAttribute('data-category');
      currentImages = [];

      galleryItems.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
          item.classList.remove('hidden');
          currentImages.push({
            src: item.querySelector('img').src,
            title: item.querySelector('.image-title').textContent,
            alt: item.querySelector('img').alt
          });
        } else {
          item.classList.add('hidden');
        }
      });

      currentIndex = 0;
    });
  });

  // Lightbox functionality
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const category = document.querySelector('.filter-btn.active').getAttribute('data-category');
      currentImages = Array.from(galleryItems)
        .filter(item => category === 'all' || item.getAttribute('data-category') === category)
        .map(item => ({
          src: item.querySelector('img').src,
          title: item.querySelector('.image-title').textContent,
          alt: item.querySelector('img').alt
        }));

      currentIndex = Array.from(galleryItems).indexOf(item);
      showLightbox(currentImages[currentIndex].src, currentImages[currentIndex].title, currentImages[currentIndex].alt);
    });
  });

  function showLightbox(src, title, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxTitle.textContent = title;
    lightbox.style.display = 'flex';
  }

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  // Navigation
  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    showLightbox(currentImages[currentIndex].src, currentImages[currentIndex].title, currentImages[currentIndex].alt);
  });

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % currentImages.length;
    showLightbox(currentImages[currentIndex].src, currentImages[currentIndex].title, currentImages[currentIndex].alt);
  });

  // Close lightbox on click outside image
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'flex') {
      if (e.key === 'ArrowLeft') {
        prevBtn.click();
      } else if (e.key === 'ArrowRight') {
        nextBtn.click();
      } else if (e.key === 'Escape') {
        closeBtn.click();
      }
    }
  });

  // Touch swipe navigation for lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50; // Minimum swipe distance in pixels
    if (touchEndX < touchStartX - swipeThreshold) {
      nextBtn.click(); // Swipe left to go to next image
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      prevBtn.click(); // Swipe right to go to previous image
    }
  }
});
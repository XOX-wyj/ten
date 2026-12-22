document.addEventListener('DOMContentLoaded', () => {
    // 1. 粉色星星点击互动
    const stars = document.querySelectorAll('.star');
    stars.forEach(star => {
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        star.classList.remove('popped');
        void star.offsetWidth; // 触发重绘
        star.classList.add('popped');
      });
    });
  
    // 2. 图片灯箱 Lightbox 功能
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="关闭">&times;</button>
      <img src="" alt="预览大图">
    `;
    document.body.appendChild(lightbox);
  
    const lbImg = lightbox.querySelector('img');
    const lbClose = lightbox.querySelector('.lightbox-close');
  
    // 为所有画报图片绑定点击预览
    const zoomableImages = document.querySelectorAll('.collage-item img, .caption-card img');
    zoomableImages.forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lightbox.classList.add('active');
      });
    });
  
    const closeLightbox = () => lightbox.classList.remove('active');
    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  
    // 3. 键盘左右方向键快捷翻页
    document.addEventListener('keydown', (e) => {
      const nextBtn = document.querySelector('.page-btn.next');
      const prevBtn = document.querySelector('.page-btn.prev');
      if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
      if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
    });
  });

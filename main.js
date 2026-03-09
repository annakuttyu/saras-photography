import './style.css'

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     Navigation Background on Scroll & Mobile Menu
     ========================================================================== */
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  /* ==========================================================================
     Hero Slideshow
     ========================================================================== */
  const slides = document.querySelectorAll('.hero-slideshow .slide');
  let currentSlide = 0;

  function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  // Change slide every 6 seconds
  if(slides.length > 1) {
    setInterval(nextSlide, 6000);
  }

  /* ==========================================================================
     Scroll Reveal Animations (Intersection Observer)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-text, .reveal-fade, .reveal-slide-up, .reveal-scale, .image-reveal, .content-reveal');

  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      
      entry.target.classList.add('active');
      
      // Optional: unobserve after reveal
      // observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealOnScroll.observe(el);
  });

  /* ==========================================================================
     Portfolio Gallery Data & Filtering Logic
     ========================================================================== */
  const galleryData = [
    { id: 1, type: 'weddings', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1887&auto=format&fit=crop', title: 'Ethereal Vows' },
    { id: 2, type: 'portraits', src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop', title: 'Soulful Gazes' },
    { id: 3, type: 'travel', src: 'https://images.unsplash.com/photo-1516483638261-f4085ee6b633?q=80&w=2066&auto=format&fit=crop', title: 'Italian Riviera' },
    { id: 4, type: 'weddings', src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=2070&auto=format&fit=crop', title: 'The First Dance' },
    { id: 5, type: 'portraits', src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop', title: 'Editorial Black & White' },
    { id: 6, type: 'travel', src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop', title: 'Swiss Alps' },
    { id: 7, type: 'weddings', src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop', title: 'Details in Light' },
    { id: 8, type: 'portraits', src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1888&auto=format&fit=crop', title: 'Golden Hour Story' },
    { id: 9, type: 'travel', src: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop', title: 'Desert Wandering' }
  ];

  const galleryGrid = document.getElementById('gallery-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Render Gallery items
  function renderGallery(filter = 'all') {
    if(!galleryGrid) return;
    galleryGrid.innerHTML = '';
    
    const filteredData = filter === 'all' 
      ? galleryData 
      : galleryData.filter(item => item.type === filter);

    filteredData.forEach(item => {
      const el = document.createElement('div');
      el.className = `masonry-item ${item.type}`;
      el.innerHTML = `
        <div class="image-wrapper" data-lb-src="${item.src}" data-lb-title="${item.title}">
          <img src="${item.src}" alt="${item.title}" loading="lazy">
          <div class="item-overlay">
            <h3>${item.title}</h3>
            <span>${item.type}</span>
          </div>
        </div>
      `;
      galleryGrid.appendChild(el);
    });

    // Re-attach lightbox listeners for new elements
    attachLightboxListeners();
  }

  // Initial render
  renderGallery();

  // Filter Click Handlers
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked
      btn.classList.add('active');
      // Render filtered
      renderGallery(btn.dataset.filter);
    });
  });

  /* ==========================================================================
     Lightbox functionality
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const closeLbBtn = document.querySelector('.close-lightbox');

  function attachLightboxListeners() {
    // Gallery Items
    document.querySelectorAll('.portfolio-gallery .image-wrapper').forEach(wrapper => {
      wrapper.addEventListener('click', (e) => {
        const src = wrapper.dataset.lbSrc;
        const title = wrapper.dataset.lbTitle;
        if(src) {
           openLightbox(src, title);
        }
      });
    });

    // Featured Work Items (adding simple lightbox to these too)
    document.querySelectorAll('.featured-work .image-wrapper').forEach(wrapper => {
        wrapper.addEventListener('click', (e) => {
           const img = wrapper.querySelector('img');
           const h3 = wrapper.querySelector('h3');
           if(img) {
               openLightbox(img.src, h3 ? h3.innerText : '');
           }
        });
    });
  }

  function openLightbox(src, caption) {
    if(!lightbox) return;
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent scrolling
  }

  function closeLightbox() {
    if(!lightbox) return;
    lightbox.classList.remove('active');
    setTimeout(() => { lightboxImg.src = ''; }, 300); // Clear after animation
    document.body.style.overflow = ''; // Restore scrolling
  }

  if(closeLbBtn) {
    closeLbBtn.addEventListener('click', closeLightbox);
  }

  if(lightbox) {
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if(e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // Form Submission Prevent Default
  const form = document.getElementById('bookingForm');
  if(form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const originalText = btn.textContent;
      
      btn.textContent = 'Sending...';
      btn.style.opacity = '0.7';
      
      // Simulate API call
      setTimeout(() => {
        btn.textContent = 'Message Sent ✓';
        btn.style.backgroundColor = '#28a745';
        btn.style.color = '#fff';
        btn.style.opacity = '1';
        form.reset();
        
        setTimeout(() => {
           btn.textContent = originalText;
           btn.style.backgroundColor = '';
           btn.style.color = '';
        }, 3000);
      }, 1500);
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. Header Scroll Effect & Active Links
  // ==========================================
  const header = document.getElementById('site-header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Scroll header background
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy active navigation highlight
    let current = '';
    const scrollPosition = window.scrollY + 120; // offset for nav header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // ==========================================
  // 2. Mobile Navigation Toggle
  // ==========================================
  const menuToggle = document.getElementById('menu-toggle');
  const navList = document.getElementById('nav-list');

  if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navList.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navList.classList.remove('active');
      });
    });
  }

  // ==========================================
  // 3. Dynamic Number Counter Animation
  // ==========================================
  const statNumbers = document.querySelectorAll('.stat-num');
  
  const animateStats = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statEl = entry.target;
        const targetVal = parseInt(statEl.getAttribute('data-target'), 10);
        let currentVal = 0;
        const duration = 1500; // 1.5 seconds animation
        const steps = 50;
        const stepTime = duration / steps;
        const increment = targetVal / steps;

        const timer = setInterval(() => {
          currentVal += increment;
          if (currentVal >= targetVal) {
            statEl.textContent = targetVal + (statEl.textContent.includes('%') || statEl.getAttribute('data-target') === '92' ? '%' : '+');
            clearInterval(timer);
          } else {
            statEl.textContent = Math.floor(currentVal) + '+';
          }
        }, stepTime);

        // Stop observing once animated
        observer.unobserve(statEl);
      }
    });
  };

  const statsObserver = new IntersectionObserver(animateStats, {
    threshold: 0.5
  });

  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });

  // ==========================================
  // 4. Testimonials Slider
  // ==========================================
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let slideInterval;

  const showSlide = (index) => {
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  };

  const nextSlide = () => {
    let next = currentSlide + 1;
    if (next >= testimonialCards.length) {
      next = 0;
    }
    showSlide(next);
  };

  const startSlideShow = () => {
    stopSlideShow();
    slideInterval = setInterval(nextSlide, 5000); // Change testimonials every 5s
  };

  const stopSlideShow = () => {
    if (slideInterval) {
      clearInterval(slideInterval);
    }
  };

  // Add click events to testimonial navigation dots
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.target.getAttribute('data-index'), 10);
      showSlide(targetIndex);
      startSlideShow(); // restart interval
    });
  });

  // Start testimonial cycle if testimonial elements exist
  if (testimonialCards.length > 0) {
    startSlideShow();
  }

  // ==========================================
  // 5. Volunteer/Join Us Modal Handler
  // ==========================================
  const modal = document.getElementById('registration-modal');
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const closeSuccessBtn = document.getElementById('close-success-btn');
  const formState = document.getElementById('modal-form-state');
  const successState = document.getElementById('modal-success-state');
  const joinForm = document.getElementById('join-us-form');

  const openModal = () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    // Make sure form state is active
    formState.style.display = 'block';
    successState.style.display = 'none';
  };

  const closeModal = () => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Unlock background scrolling
  };

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside the content box
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Handle Form Submission with Interactive Feedback
  if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Collect form values (mock submission)
      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const role = document.getElementById('reg-role').value;
      const message = document.getElementById('reg-message').value;

      console.log('Registration Submitted:', { name, email, role, message });

      // Trigger custom UI success transition
      formState.style.display = 'none';
      successState.style.display = 'flex';
      
      // Reset the form
      joinForm.reset();
    });
  }

  // ==========================================
  // 6. Newsletter Subscription Feedback
  // ==========================================
  const newsletterForm = document.getElementById('newsletter-subscribe');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      const email = emailInput.value;
      
      console.log('Newsletter Subscription:', email);

      // Create a floating feedback toast for the user
      showToast(`Thank you for subscribing, ${email}!`);
      
      // Reset input
      newsletterForm.reset();
    });
  }

  // Helper function to render a sleek, animated glassmorphic notification toast
  const showToast = (message) => {
    // Check if toast already exists, remove it
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
      existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast-notification glass-panel';
    toast.innerHTML = `
      <div style="display: flex; align-items: center; gap: 0.75rem; color: #00f0ff;">
        <span>✓</span>
        <span style="color: #f3f1f6; font-size: 0.9rem; font-weight: 500;">${message}</span>
      </div>
    `;

    // Apply inline quick styling for absolute placement, transitioning with slide-up
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '-60px',
      right: '2rem',
      padding: '1rem 1.5rem',
      borderRadius: '30px',
      zIndex: '3000',
      transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      boxShadow: '0 8px 32px 0 rgba(0, 240, 255, 0.1)',
      border: '1px solid rgba(0, 240, 255, 0.25)',
      opacity: '0'
    });

    document.body.appendChild(toast);

    // Trigger transition
    setTimeout(() => {
      toast.style.bottom = '2rem';
      toast.style.opacity = '1';
    }, 100);

    // Automatically remove after 4 seconds
    setTimeout(() => {
      toast.style.bottom = '-60px';
      toast.style.opacity = '0';
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4000);
  };
});

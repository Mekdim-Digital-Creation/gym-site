document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll State ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  // --- Schedule Tab Selector ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const dayPanels = document.querySelectorAll('.schedule-day-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const day = btn.getAttribute('data-day');

      // Update active button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update active schedule panel
      dayPanels.forEach(panel => {
        if (panel.id === `day-${day}`) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  // --- Modal Popup Logic (Book a Free Tour) ---
  const modal = document.getElementById('bookingModal');
  const openModalBtns = document.querySelectorAll('.btn-open-modal');
  const closeModalBtn = document.getElementById('closeModal');
  const bookingForm = document.getElementById('bookingForm');
  const modalSuccessMsg = document.getElementById('modalSuccessMsg');

  if (modal && closeModalBtn) {
    // Open modal
    openModalBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Disable scroll under modal
      });
    });

    // Close modal
    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = ''; // Re-enable scroll
      if (bookingForm) {
        bookingForm.reset();
        bookingForm.style.display = 'block';
      }
      if (modalSuccessMsg) {
        modalSuccessMsg.style.display = 'none';
      }
    };

    closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal on overlay click
    const overlay = modal.querySelector('.modal-overlay');
    if (overlay) {
      overlay.addEventListener('click', closeModal);
    }

    // Handle modal booking form submit
    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple validation
        const name = document.getElementById('modalName').value.trim();
        const email = document.getElementById('modalEmail').value.trim();
        const phone = document.getElementById('modalPhone').value.trim();

        if (name && email && phone) {
          // Hide form & show success message
          bookingForm.style.display = 'none';
          if (modalSuccessMsg) {
            modalSuccessMsg.textContent = `Thank you, ${name}! Your free tour has been booked. A trainer will contact you shortly.`;
            modalSuccessMsg.style.display = 'block';
          }

          // Automatically close modal after a brief delay
          setTimeout(() => {
            closeModal();
          }, 3000);
        }
      });
    }
  }

  // --- Contact Form Submission ---
  const contactForm = document.getElementById('contactForm');
  const contactSuccessMsg = document.getElementById('contactSuccessMsg');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (name && email && message) {
        // Display success message
        contactForm.reset();
        if (contactSuccessMsg) {
          contactSuccessMsg.textContent = `Thank you, ${name}! Your message has been sent successfully. We will get back to you soon.`;
          contactSuccessMsg.style.display = 'block';

          // Hide message after 5 seconds
          setTimeout(() => {
            contactSuccessMsg.style.display = 'none';
          }, 5000);
        }
      }
    });
  }

  // --- Intersection Observer for Scroll Entrance Animations ---
  const animateOnScroll = () => {
    const animatedElements = document.querySelectorAll('.scroll-animate');

    const observerOptions = {
      root: null, // Viewport
      threshold: 0.1, // Trigger when 10% of element is visible
      rootMargin: '0px 0px -50px 0px' // Offset slightly to trigger naturally
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target); // Animate only once
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  };

  animateOnScroll();
});

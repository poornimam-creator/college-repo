document.addEventListener('DOMContentLoaded', () => {
  // --- Interactive Custom Cursor Glow ---
  const cursorGlow = document.querySelector('.cursor-glow');
  
  if (cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      // Use requestAnimationFrame for performance
      requestAnimationFrame(() => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      });
    });
    
    // Expand or shrink glow on interactable hover
    const interactables = document.querySelectorAll('a, button, .btn, .travel-card, .family-box, .hobby-tag, .form-control');
    interactables.forEach(item => {
      item.addEventListener('mouseenter', () => {
        cursorGlow.style.width = '400px';
        cursorGlow.style.height = '400px';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 75%)';
      });
      item.addEventListener('mouseleave', () => {
        cursorGlow.style.width = '300px';
        cursorGlow.style.height = '300px';
        cursorGlow.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.08) 0%, transparent 75%)';
      });
    });
  }

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };
  
  // Initial check and event binding
  revealOnScroll();
  window.addEventListener('scroll', revealOnScroll);

  // --- Travel Grid Filtering ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const travelCards = document.querySelectorAll('.travel-card');
  
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button class
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      travelCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          // Force a reflow to trigger animation
          void card.offsetWidth;
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px) scale(0.95)';
          // Wait for CSS transition then hide
          setTimeout(() => {
            if (btn.getAttribute('data-filter') !== 'all' && cardCategory !== btn.getAttribute('data-filter')) {
              card.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });

  // --- Family & Daughter Section Tab Switcher ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      
      // Update buttons
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      // Update panels
      tabPanels.forEach(panel => {
        if (panel.id === targetTab) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  // --- Dynamic Navbar Background on Scroll ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.style.background = 'rgba(7, 10, 19, 0.9)';
        navbar.style.borderBottomColor = 'rgba(6, 182, 212, 0.15)';
        navbar.style.boxShadow = '0 10px 30px -10px rgba(0, 0, 0, 0.5)';
      } else {
        navbar.style.background = 'rgba(7, 10, 19, 0.6)';
        navbar.style.borderBottomColor = 'var(--card-border)';
        navbar.style.boxShadow = 'none';
      }
    });
  }

  // --- Form Submission Handling (Mocked) ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.innerHTML;
      
      // Visual feedback
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
      
      setTimeout(() => {
        // Successful mock submit
        submitBtn.style.background = 'var(--accent-rose)';
        submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        
        // Show notification toast
        showToast('Thank you for reaching out! I will get back to you soon.', 'success');
        
        contactForm.reset();
        
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.style.background = '';
          submitBtn.innerHTML = originalText;
        }, 3000);
      }, 1500);
    });
  }
  
  // Custom Toast Notification System
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      right: 30px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid ${type === 'success' ? 'var(--accent-rose)' : 'var(--accent-cyan)'};
      box-shadow: ${type === 'success' ? 'var(--glow-rose)' : 'var(--glow-cyan)'};
      color: var(--text-primary);
      padding: 1rem 2rem;
      border-radius: 12px;
      backdrop-filter: blur(10px);
      z-index: 1000;
      font-weight: 500;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      display: flex;
      align-items: center;
      gap: 0.75rem;
    `;
    
    const icon = type === 'success' ? 'fa-heart' : 'fa-info-circle';
    toast.innerHTML = `<i class="fas ${icon}" style="color: ${type === 'success' ? 'var(--accent-rose)' : 'var(--accent-cyan)'}"></i> ${message}`;
    
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 10);
    
    // Animate out
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4000);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('active', open);
  }

  menuToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
  document.querySelector('.navbar').addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      for (const button of filterTabs) {
        button.setAttribute('aria-pressed', String(button === tab));
      }
      const filter = tab.dataset.filter;
      for (const card of projectCards) {
        card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
      }
    });
  });

  // Highlight the current section.
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    let currentSection = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (pageYOffset >= (sectionTop - 150)) {
        currentSection = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });

  // Submit the existing contact form through Web3Forms.
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);
      formData.append('access_key', 'd019e35d-dd3f-47b5-a375-b119e1e6d46e');

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          alert('Thank you! Your message has been sent successfully.');
          contactForm.reset();
        } else {
          alert('Oops! Something went wrong: ' + data.message);
        }
      })
      .catch(() => {
        alert('Connection error! Could not reach the email server.');
      })
      .finally(() => {
        submitBtn.textContent = 'Send Message';
        submitBtn.disabled = false;
      });
    });
  }
});

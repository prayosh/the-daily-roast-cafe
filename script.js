/**
 * The Daily Roast Cafe — Interaction Functionality
 * Manages the mobile menu drawer toggle and accessibility state.
 */

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('mobileMenuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  // Toggle mobile navigation visibility
  const toggleMenu = () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    
    // Toggle active state
    mobileMenu.classList.toggle('active');
    
    // Update ARIA accessible attributes
    menuToggle.setAttribute('aria-expanded', !isExpanded);
  };

  // Click event for the hamburger button
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });
  }

  // Close the menu when any mobile link is clicked (crucial for single page navigation)
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  // Close menu if user clicks outside of it when active
  document.addEventListener('click', (e) => {
    if (mobileMenu && mobileMenu.classList.contains('active')) {
      const isClickInsideMenu = mobileMenu.contains(e.target);
      const isClickOnToggle = menuToggle.contains(e.target);
      
      if (!isClickInsideMenu && !isClickOnToggle) {
        toggleMenu();
      }
    }
  });
});

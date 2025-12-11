export default (function () {
  const searchBox = document.querySelector('.search-box');
  const searchInput = document.querySelector('.search-input');
  
  if (searchBox && searchInput) {
    const searchToggle = searchBox.querySelector('a');
    const searchField = searchInput.querySelector('input');
    
    if (searchToggle && searchField) {
      searchToggle.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        
        // Close any open dropdowns first
        const dropdowns = document.querySelectorAll('.nav-right .dropdown');
        dropdowns.forEach(dropdown => {
          dropdown.classList.remove('show');
          const menu = dropdown.querySelector('.dropdown-menu');
          if (menu) menu.classList.remove('show');
        });
        
        // Toggle search state
        const isActive = searchInput.classList.contains('active');
        const searchIcon = searchToggle.querySelector('i');
        
        if (isActive) {
          // Close search
          searchInput.classList.remove('active');
          document.body.classList.remove('search-open');
          
          // Change icon back to search
          if (searchIcon) {
            searchIcon.className = 'ti-search';
          }
          
          // Clear input
          searchField.value = '';
          searchField.blur();
        } else {
          // Open search
          searchInput.classList.add('active');
          document.body.classList.add('search-open');
          
          // Change icon to close
          if (searchIcon) {
            searchIcon.className = 'ti-close';
          }
          
          // Focus the input after a short delay
          setTimeout(() => {
            searchField.focus();
          }, 100);
        }
      });
      
      // Close search on escape
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && searchInput && searchInput.classList.contains('active')) {
          searchInput.classList.remove('active');
          document.body.classList.remove('search-open');
          
          // Reset icon
          if (searchToggle) {
            const searchIcon = searchToggle.querySelector('i');
            if (searchIcon) {
              searchIcon.className = 'ti-search';
            }
          }
          
          // Clear input
          if (searchField) {
            searchField.value = '';
            searchField.blur();
          }
        }
      });
      
      // Handle search input
      searchField.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const query = searchField.value.trim();
          if (query) {
            // Search query submitted
            // Implement your search logic here
            
            // For demo, close search after "searching"
            searchInput.classList.remove('active');
            document.body.classList.remove('search-open');
            
            const searchIcon = searchToggle.querySelector('i');
            if (searchIcon) {
              searchIcon.className = 'ti-search';
            }
            
            searchField.value = '';
            searchField.blur();
          }
        }
      });
    }
  }
}());
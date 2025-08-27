const toggle = document.getElementById('toggleMode');
const icon = toggle.querySelector('i');

toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark_mode');
    toggle.classList.toggle('theme-toggle--active');
       if (icon.classList.contains('bi-moon-fill')) {
       
           icon.classList.remove('bi-moon-fill');
        icon.classList.add('bi-brightness-high-fill');
    } else {
         icon.classList.remove('bi-brightness-high-fill');
        icon.classList.add('bi-moon-fill'); 
      
    }
    
});

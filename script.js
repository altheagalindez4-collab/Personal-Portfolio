function uploadPicture(event, imgId) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  
  reader.onload = function(e) { 
    const imageDataUrl = e.target.result;
    document.getElementById(imgId).src = imageDataUrl;
    localStorage.setItem(imgId + '_saved', imageDataUrl);
  };
  
  reader.readAsDataURL(file);
}


function openModal(modalId) {
  document.getElementById(modalId).style.display = 'block';
  document.body.style.overflow = 'hidden';
}


function closeModal(modalId) {
  document.getElementById(modalId).style.display = 'none';
  document.body.style.overflow = 'auto';
}

window.onclick = function(event) {
  if (event.target.classList.contains('modal')) {
    event.target.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
};

window.onload = function() {
  const imageIds = ['sportImg', 'foodImg', 'hobbyImg', 'gameImg'];
  
  imageIds.forEach(id => {
    const savedImage = localStorage.getItem(id + '_saved');
    if (savedImage) {
      const imgElement = document.getElementById(id);
      if (imgElement) {
        imgElement.src = savedImage;
      }
    }
  });

  const themeBtn = document.getElementById('themeBtn');
  if(themeBtn) {
    if(localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark');
      themeBtn.textContent = '☀️ Light Mode';
    }
    
    themeBtn.addEventListener('click', function() {
      document.body.classList.toggle('dark');
      const isDark = document.body.classList.contains('dark');
      this.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
};

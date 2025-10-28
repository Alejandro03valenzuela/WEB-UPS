function openPopup(id) {
  const popup = document.getElementById(id);
  popup.style.display = "flex";
  const content = popup.querySelector('.popup-content');
  content.classList.add('animate');
}

function closePopup(id) {
  const popup = document.getElementById(id);
  const content = popup.querySelector('.popup-content');
  content.style.animation = 'none';
  popup.style.animation = 'none';

  // efecto suave al cerrar
  content.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
  popup.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200 });

  setTimeout(() => {
    popup.style.display = "none";
  }, 200);
}

// Cierra si el usuario hace clic fuera del contenido
window.onclick = function(e) {
  const popups = document.querySelectorAll('.popup');
  popups.forEach(popup => {
    if (e.target === popup) {
      closePopup(popup.id);
    }
  });
};

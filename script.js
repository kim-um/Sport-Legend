/* Header & Footer */
document.addEventListener("DOMContentLoaded", () => {
  fetch("header.html")
    .then(response => response.text())
    .then(data => document.getElementById("site-header").innerHTML = data);

  fetch("footer.html")
    .then(response => response.text())
    .then(data => document.getElementById("site-footer").innerHTML = data);
});
/* Fin Header & Footer */ 

/* carrusel y Nosotros */
document.addEventListener('DOMContentLoaded', () => {

  // --- DATOS DE PRODUCTOS ---
  const products = [
      { id: 1, name: 'Jersey México Local 2024', price: 1299, image: '../img/JerseyCopaOro.webp', category: 'Selección Nacional' },
      { id: 2, name: 'Jersey Club América', price: 1199, image: 'img/JerseyAmerica.png', category: 'Clubes' },
      { id: 3, name: 'Jersey Chivas Guadalajara', price: 1199, image: 'img/JerseyChivas.png', category: 'Clubes' },
      { id: 4, name: 'Jersey México Visitante', price: 1299, image: 'img/JerseyMexicoVisitante.jpg', category: 'Selección Nacional' },
      { id: 5, name: 'Jersey Cruz Azul', price: 1199, image: 'img/JerseyAzul.png', category: 'Clubes' },
      { id: 6, name: 'Jersey Pumas UNAM', price: 1199, image: '../img/JerseyPumas.png', category: 'Clubes' }
  ];

  // --- Elemento del DOM ---
  const productCarousel = document.getElementById('product-carousel-inner');

  // --- FUNCIÓN PARA MOSTRAR PRODUCTOS EN EL CARRUSEL---
  function renderProducts() {
      const itemsPerSlide = 3;
      let carouselHTML = '';

      // Agrupa los productos en slides de 3
      for (let i = 0; i < products.length; i += itemsPerSlide) {
          const chunk = products.slice(i, i + itemsPerSlide);
          const isActive = i === 0 ? 'active' : '';

          carouselHTML += `<div class="carousel-item ${isActive}"><div class="row g-4">`;

          chunk.forEach(product => {
              carouselHTML += `
                  <div class="card m-4" style="width: 18rem;">
                     
                          <img src="${product.image}" class="card-img-top" alt="${product.name}">
                          <div class="card-body">
                              <h6 class="text-primary">${product.category}</h6>
                              <h5 class="card-title fw-bold">${product.name}</h5>
                               <div class="mb-3">
                                  <span class="text-warning">
                                      <i class="fas fa-star"></i>
                                      <i class="fas fa-star"></i>
                                      <i class="fas fa-star"></i>
                                      <i class="fas fa-star-half"></i>
                                      <i class="fas fa-star-half"></i>
                                  </span>
                                  <span class="ms-2">(4.2)</span>
                                 </div>
                             <div class="d-flex justify-content-between align-items-center">
                                <h4 class="price mb-0">$${product.price.toLocaleString()}</h4>
                                <button class="btn btn-agregar">Agregar</button>
                             </div>
                          </div>
                  </div>
              `;
          });
          carouselHTML += `</div></div>`;
      }
      productCarousel.innerHTML = carouselHTML;
  }

  // --- INICIALIZACIÓN ---
  renderProducts();
  lucide.createIcons(); // Para renderizar cualquier ícono de Lucide si fuera necesario
});
/* Fin carrusel y Nosotros */


/* Notificacion cuando se agrega un producto al carrito */
function mostrarNotificacion(mensaje) {
    // HTML de la notificación 
    const toastHTML = `
      <div class="toast align-items-center text-white bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">
        <div class="d-flex">
          <div class="toast-body">
            ${mensaje}
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Cerrar"></button>
        </div>
      </div>`;

    // Añade la notificación al contenedor
    document.querySelector('.toast-container').innerHTML += toastHTML;

    // Muestra la última notificación creada
    const toast = new bootstrap.Toast(
      document.querySelector('.toast-container .toast:last-child'),
      {
        autohide: true,
        delay: 2500 
      }
    );
    toast.show();
  }

  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-agregar')) {
      mostrarNotificacion('Se agregó al carrito de compras');
    }
  });

  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-warning')) {
      mostrarNotificacion('Se agregó al carrito de compras');
    }
  });

  document.querySelector('.btn-form').addEventListener('click', function() {
    const form = document.getElementById('contactForm');
  
    // Si el formulario NO es válido
    if (!form.checkValidity()) {
      form.classList.add('was-validated'); 
      return; 
    }
  
    // Si todo está correcto
    mostrarNotificacion('Se mandó correctamente tu mensaje');
    form.reset();
    form.classList.remove('was-validated');
  });
/* Fin notificacion cuando se agrega un producto */


/* banner */
document.addEventListener("DOMContentLoaded", () => {

  const comprarBtn = document.getElementById("comprarBtn");


  comprarBtn.addEventListener("click", () => {
    alert("Gracias por tu interés 🇲🇽\nPróximamente podrás completar tu compra.");
  });

});

/* fin banner */
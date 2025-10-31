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
/* =========================================================
   LOGICA DEL LOADER - Invitación Ángela & Walter
========================================================= */

window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    // Esperamos un mini segundo (300ms) para que la transición no sea brusca
    setTimeout(() => {
        if (loader) {
            loader.classList.add('fade-out');
            
            // Opcional: Eliminamos el elemento del HTML después de la animación 
            // para liberar memoria en el celular del invitado
            setTimeout(() => {
                loader.remove();
            }, 600); // 600ms coincide con el tiempo de transición del CSS
        }
    }, 300);
});
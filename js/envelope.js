/* =========================================================
   LOGICA UNIFICADA: APERTURA DEL SOBRE Y REVELACIÓN
   Ángela & Walter
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    const envelopeContainer = document.getElementById('envelope');
    const envelopeSection = document.getElementById('envelope-section');
    const invitationContent = document.getElementById('invitation-content'); // El contenedor global nuevo

    if (envelopeContainer) {
        envelopeContainer.addEventListener('click', () => {
            
            // 1. Añadimos clase de apertura (CSS maneja la animación del sobre/carta)
            envelopeContainer.classList.add('envelope-open');

            // 2. Quitamos el texto de "Toca para abrir" si existe
            const openText = document.querySelector(".open-text");
            if (openText) openText.style.opacity = 0;

            // 3. Esperamos a que la animación de la carta termine (1.5s)
            setTimeout(() => {
                
                // Desvanecemos el sobre completo
                if (envelopeSection) envelopeSection.classList.add('fade-out');

                // Revelamos todo el contenido de la invitación
                if (invitationContent) {
                    invitationContent.classList.remove('hidden');
                    invitationContent.classList.add('fade-in');
                }

                // 4. Eliminamos el sobre del DOM para limpiar memoria
                setTimeout(() => {
                    if (envelopeSection) envelopeSection.style.display = 'none';
                }, 800); 

            }, 1500); 
        });
    }
});
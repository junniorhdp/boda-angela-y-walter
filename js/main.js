/* =========================================================
   JAVASCRIPT PRINCIPAL
   
   Invitación:
   Ángela Ochoa & Walter López
========================================================= */


document.addEventListener(
"DOMContentLoaded",
()=>{


    /*
    Confirmamos que la página
    cargó correctamente
    */

    console.log(
    "Invitación cargada correctamente 💍"
    );


});

/* =========================================================
   LÓGICA GENERAL Y EFECTOS INTERACTIVOS - Ángela & Walter
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. CONTROL DE MÚSICA ---
    const musicBtn = document.getElementById('music-btn');
    const audio = document.getElementById('bg-music');
    
    if (musicBtn && audio) {
        musicBtn.addEventListener('click', () => {
            if (audio.paused) {
                audio.play();
                musicBtn.classList.remove('paused');
                musicBtn.classList.add('playing');
            } else {
                audio.pause();
                musicBtn.classList.remove('playing');
                musicBtn.classList.add('paused');
            }
        });
    }

    // --- 2. REVELADO DE SECCIONES EN RUTA (Scroll Reveal) ---
    const revealSections = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85; // Se activa al alcanzar el 85% de la pantalla

        revealSections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.classList.add('active');
            }
        });
    };

    // Escuchamos el movimiento en el celular
    window.addEventListener('scroll', revealOnScroll);
    
    // Ejecución inicial por si alguna sección ya es visible
    revealOnScroll();
});

/* =========================================================
   MOTOR DEL TEMPORIZADOR REVOLUCIONADO (100% FUNCIONAL)
   Ángela & Walter - 5 de Agosto de 2026
========================================================= */

// Usamos el formato ISO compatible con todos los navegadores móviles (Safari/Chrome/Firefox)
// Año 2026, Mes 08 (Agosto), Día 05, Hora 00:00:00
const targetDate = new Date('2026-08-05T00:00:00').getTime();

const updateCountdown = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    // Capturamos los contenedores del HTML
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    // Si la fecha esperada ya llegó o pasó, congelamos el reloj en cero
    if (difference < 0) {
        if (daysElement) daysElement.innerText = '00';
        if (hoursElement) hoursElement.innerText = '00';
        if (minutesElement) minutesElement.innerText = '00';
        if (secondsElement) secondsElement.innerText = '00';
        clearInterval(countdownInterval);
        return;
    }

    // Fórmulas matemáticas precisas para desgolsar el tiempo
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Renderizamos en pantalla agregando un cero a la izquierda si el valor es menor a 10 (ej: "05" en vez de "5")
    if (daysElement) daysElement.innerText = days < 10 ? '0' + days : days;
    if (hoursElement) hoursElement.innerText = hours < 10 ? '0' + hours : hours;
    if (minutesElement) minutesElement.innerText = minutes < 10 ? '0' + minutes : minutes;
    if (secondsElement) secondsElement.innerText = seconds < 10 ? '0' + seconds : seconds;
};

// Creamos el intervalo para que se ejecute en bucle exactamente cada 1 segundo (1000 milisegundos)
const countdownInterval = setInterval(updateCountdown, 1000);

// Forzamos una ejecución inmediata al cargar la página para que el invitado 
// no vea un "00" estático durante el primer segundo.
updateCountdown();

// --- 4. GENERADOR DE PÉTALOS ELEGANTES PARA LA PORTADA ---
const createPetal = () => {
    const container = document.getElementById('petals-container');
    if (!container) return;

    const petal = document.createElement('div');
    petal.classList.add('petal');

    // 1. Posición horizontal aleatoria (0% a 100% del ancho de la pantalla)
    petal.style.left = Math.random() * 100 + '%';

    // 2. Tamaño aleatorio (Pétalos de 10px a 22px para dar efecto de profundidad)
    const size = Math.random() * 12 + 10; 
    petal.style.width = size + 'px';
    petal.style.height = size + 'px';

    // 3. Duración de la caída aleatoria (Entre 6 y 12 segundos para que no caigan todos al tiempo)
    const duration = Math.random() * 6 + 6;
    petal.style.animationDuration = duration + 's';

    // 4. Retraso aleatorio para el inicio de cada pétalo
    petal.style.animationDelay = Math.random() * 5 + 's';

    // Hace que la mitad de las hojas apunten en direcciones opuestas para mayor realismo
    if (Math.random() > 0.5) {
        petal.style.transform = 'scaleX(-1)';
    }

    // Añadimos el pétalo al contenedor
    container.appendChild(petal);

    // Eliminamos el pétalo del código una vez termine de caer para no saturar el celular
    setTimeout(() => {
        petal.remove();
    }, (duration + 5) * 1000);
};

// Generamos 15 pétalos iniciales con tiempos distribuidos de forma automática
for (let i = 0; i < 15; i++) {
    createPetal();
}

// Mantenemos un flujo constante creando un nuevo pétalo cada 600 milisegundos
setInterval(createPetal, 600);



/* =========================================================
   REVELACIÓN DE SECCIONES ULTRA-POTENTE (Intersection Observer)
========================================================= */
const inicializarScrollReveal = () => {
    const secciones = document.querySelectorAll('.scroll-reveal');
    
    const opciones = {
        root: null, // Usa la pantalla del celular como base
        rootMargin: '0px',
        threshold: 0.15 // Se activa cuando se ve el 15% de la sección
    };

    const observador = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Deja de vigilarla una vez que ya apareció
            }
        });
    }, opciones);

    secciones.forEach(seccion => {
        observador.observe(seccion);
    });
};

// Lo disparamos en el momento en que se abre el sobre para que empiece a vigilar
const sobre = document.getElementById('envelope');
if (sobre) {
    sobre.addEventListener('click', () => {
        // Un pequeño retraso para que coincida con la apertura del sobre
        setTimeout(inicializarScrollReveal, 600);
    });
} else {
    // Por si acaso el sobre no existe o estás probando directo
    document.addEventListener('DOMContentLoaded', inicializarScrollReveal);
}
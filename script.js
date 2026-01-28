// --- CONFIGURACIÓN ---
const FECHA_INICIO = new Date(2024, 11, 12); // 12 Dic 2024
const music = document.getElementById('bg-music');

// --- INICIO ---
async function iniciarHistoria() {
    music.volume = 0.4; 
    music.play().catch(e => console.log("Audio play error"));

    // Desvanecer inicio
    const inicio = document.getElementById('scene-0');
    inicio.style.opacity = '0';
    setTimeout(() => { inicio.classList.remove('active'); }, 1000);

    // Iniciar efectos de fondo
    crearLuciérnagas();
    crearLluviaCorazones(400); // Ritmo suave inicial

    // === LÍNEA DE TIEMPO (Total aprox: 90 segundos) ===

    // 1. Hola vida
    cambiarEscena('scene-1');
    await esperar(5000);

    // 2. Detener tiempo
    cambiarEscena('scene-2');
    await esperar(6000);

    // 3. El Juego (Origen)
    cambiarEscena('scene-3');
    await esperar(6000);

    // 4. La Fecha (12 Dic)
    cambiarEscena('scene-4');
    await esperar(6000);

    // 5. Carta
    cambiarEscena('scene-5');
    await escribirTexto("Desde que llegaste, cada partida, cada llamada y cada día,\ntienen un color diferente.\nGracias por ser mi paz y mi locura.", 'text-typewriter');
    await esperar(6000); // Tiempo extra para leer

    // 6. Palabras (Risa, Voz, Corazón)
    cambiarEscena('scene-6');
    await animarPalabras();
    await esperar(2000);

    // 7. Distancia (Mapa)
    cambiarEscena('scene-7');
    await esperar(7000);

    // 8. Resiliencia
    cambiarEscena('scene-8');
    await esperar(5000);

    // 9. Certeza (Corazón vive contigo)
    cambiarEscena('scene-9');
    await esperar(5000);

    // 10. FOTOS (El momento mágico)
    cambiarEscena('scene-10');
    crearLluviaCorazones(100); // Lluvia intensa
    await reproducirFotosRapido(); // 12 segundos

    // 11. No es suficiente
    cambiarEscena('scene-11');
    crearLluviaCorazones(400); // Volver a ritmo normal
    await esperar(5000);

    // 12. Futuro / Canas
    cambiarEscena('scene-12');
    await esperar(8000);

    // 13. Promesa
    cambiarEscena('scene-13');
    await esperar(6000);

    // 14. Gratitud
    cambiarEscena('scene-14');
    await esperar(5000);

    // 15. FINAL
    cambiarEscena('scene-15');
    iniciarContador();
    setInterval(() => crearLluviaCorazones(200), 5000); // Explosiones periódicas
}

// --- UTILIDADES ---
function cambiarEscena(id) {
    // Fade out actual
    document.querySelectorAll('.scene.active').forEach(s => {
        s.style.opacity = '0';
        setTimeout(() => s.classList.remove('active'), 1000);
    });
    
    // Fade in nueva
    const scene = document.getElementById(id);
    if(scene) {
        setTimeout(() => {
            scene.classList.add('active');
            scene.style.opacity = '1';
        }, 1000); // Esperar a que la anterior se vaya
    }
}

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function escribirTexto(texto, id) {
    return new Promise(resolve => {
        const el = document.getElementById(id);
        el.innerHTML = '';
        let i = 0;
        const speed = 70; // Velocidad escritura
        function type() {
            if(i < texto.length) {
                el.innerHTML += (texto.charAt(i) === '\n') ? '<br>' : texto.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        type();
    });
}

async function animarPalabras() {
    const w1 = document.querySelector('.w1');
    const w2 = document.querySelector('.w2');
    const w3 = document.querySelector('.w3');
    
    w1.classList.add('show'); await esperar(1500);
    w2.classList.add('show'); await esperar(1500);
    w3.classList.add('show'); await esperar(2000);
}

async function reproducirFotosRapido() {
    const img = document.getElementById('slideshow-img');
    const TIEMPO_TOTAL = 12000; // 12 segundos para disfrutar más
    const CANTIDAD = 5; 
    
    for(let i=0; i<CANTIDAD; i++) {
        let random = Math.ceil(Math.random() * 50);
        img.style.opacity = 0;
        await esperar(400);
        img.src = `img/${random}.jpg`;
        // Safety: Si la imagen falla, muestra la 1.jpg
        img.onerror = function() { this.src = 'img/1.jpg'; };
        img.onload = () => img.style.opacity = 1;
        await esperar((TIEMPO_TOTAL/CANTIDAD) - 400);
    }
}

function iniciarContador() {
    const hoy = new Date();
    const dif = hoy - FECHA_INICIO;
    const dias = Math.floor(dif / (1000 * 60 * 60 * 24));
    document.getElementById('days-count').innerText = dias;
}

// --- EFECTOS DE FONDO ---
function crearLluviaCorazones(intervalo) {
    const container = document.getElementById('hearts-background');
    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    heart.innerHTML = '<i class="fas fa-heart"></i>';
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 5 + "s"; 
    heart.style.fontSize = Math.random() * 30 + 10 + "px";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
    
    setTimeout(() => crearLluviaCorazones(intervalo), intervalo);
}

function crearLuciérnagas() {
    const container = document.getElementById('fireflies');
    for(let i=0; i<30; i++) {
        const f = document.createElement('div');
        f.classList.add('firefly');
        f.style.top = Math.random() * 100 + "vh";
        f.style.left = Math.random() * 100 + "vw";
        f.style.animationDuration = Math.random() * 10 + 10 + "s";
        f.style.animationDelay = Math.random() * 5 + "s";
        container.appendChild(f);
    }
}
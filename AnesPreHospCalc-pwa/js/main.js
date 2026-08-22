/**
 * Punto de entrada de la aplicacion
 * ---------------------------------------------------------
 * Este es el UNICO archivo que index.html carga directamente
 * (<script type="module" src="js/main.js">). Desde aqui se
 * importa e inicializa cada pieza de la app, en orden:
 *
 *   1. Navegacion (conecta la barra inferior)
 *   2. Cada pestana/calculadora (construye su HTML y su logica)
 *   3. Pestana inicial visible
 *   4. Pantalla de bienvenida (splash)
 *   5. Registro del Service Worker (para uso offline)
 *
 * Nota: al usar type="module" el modo estricto ('use strict')
 * ya viene activado automaticamente por el navegador.
 */
import { initNavigation, switchTab } from './navigation/navigation.js';
import { initOxigeno } from './features/oxigeno.js';
import { initPediatria } from './features/pediatria.js';
import { initPesoIdeal } from './features/peso-ideal.js';
import { initAminas } from './features/aminas.js';
import { initSedantes } from './features/sedantes.js';
import { initBiblioteca } from './features/biblioteca.js';

// 1) Conectar la barra de navegacion inferior
initNavigation();

// 2) Construir cada pestana (cada una pinta su propio HTML y
//    engancha sus propios listeners la primera vez que se llama)
initOxigeno();
initPediatria();
initPesoIdeal();
initAminas();
initSedantes();
initBiblioteca();

// 3) Pestana visible al abrir la app
switchTab('oxigeno');

// 4) Pantalla de bienvenida: se oculta al tocarla o pasados 2.2s
const splashEl = document.getElementById('splash');
function hideSplash(){ splashEl.classList.add('hide'); }
splashEl.addEventListener('click', hideSplash);
setTimeout(hideSplash, 2200);

// 5) Service Worker: habilita el uso sin conexion (PWA)
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('service-worker.js').catch(()=>{});
  });
}
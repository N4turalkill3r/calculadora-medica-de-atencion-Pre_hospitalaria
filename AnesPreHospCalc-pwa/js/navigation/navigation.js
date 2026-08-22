/**
 * Navegacion entre pestanas (tabs)
 * ---------------------------------------------------------
 * La app tiene una sola pantalla <main> con varias <section>
 * (una por pestana) y les alterna la clase "active" para
 * mostrar solo una a la vez. La barra inferior (#bottomNav)
 * dispara el cambio de pestana al hacer click.
 */

/**
 * Muestra la seccion correspondiente a `tab` y oculta las demas.
 * Tambien resalta el boton activo en la barra inferior y
 * regresa el scroll de <main> hasta arriba.
 *
 * @param {string} tab - id corto de la pestana, ej: 'oxigeno'
 */
export function switchTab(tab){
  document.querySelectorAll('.section').forEach(s=>s.classList.toggle('active', s.id==='tab-'+tab));
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  document.getElementById('main').scrollTop = 0;
}

/**
 * Conecta los clics de la barra inferior (#bottomNav) con switchTab.
 * Se llama una sola vez al iniciar la app, desde main.js.
 */
export function initNavigation(){
  document.getElementById('bottomNav').addEventListener('click', e=>{
    const btn = e.target.closest('.nav-item');
    if(btn) switchTab(btn.dataset.tab);
  });
}
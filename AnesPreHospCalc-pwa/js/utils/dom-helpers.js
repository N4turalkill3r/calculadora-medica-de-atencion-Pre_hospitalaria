/**
 * Utilidades generales de la interfaz (DOM)
 * ---------------------------------------------------------
 * Funciones pequenas y reutilizables que no pertenecen a
 * ninguna calculadora en particular: formatear numeros,
 * leer inputs, escribir resultados en pantalla, etc.
 *
 * Se importan desde cualquier modulo de 'features/' que las
 * necesite. Mantenerlas aqui evita repetir codigo (principio DRY).
 */

/**
 * Formatea un numero con N decimales para mostrarlo en pantalla.
 * Si el valor no es un numero valido (NaN, Infinity, null...),
 * devuelve un guion largo '—' en vez de romper la interfaz.
 *
 * @param {number} n   - valor a formatear
 * @param {number} [dec=2] - cantidad de decimales
 * @returns {string} numero formateado, o '—' si no es valido
 */
export function fmt(n, dec=2){
  if(n===null||n===undefined||typeof n!=='number'||isNaN(n)||!isFinite(n)) return '—';
  return n.toFixed(dec);
}

/**
 * Convierte una duracion en horas (decimal) a un texto legible
 * en dias/horas/minutos, ej: 1.5 -> '1 h 30 min'.
 *
 * @param {number} hDecimal - duracion en horas (puede tener decimales)
 * @returns {string} duracion formateada, o '—' si no es valida
 */
export function fmtDur(hDecimal){
  if(hDecimal===null||hDecimal===undefined||isNaN(hDecimal)||!isFinite(hDecimal)||hDecimal<0) return '—';
  const totalMin = Math.round(hDecimal*60);
  const d = Math.floor(totalMin/1440);
  const h = Math.floor((totalMin%1440)/60);
  const m = totalMin%60;
  const parts=[];
  if(d>0) parts.push(d+' d');
  if(h>0||d>0) parts.push(h+' h');
  parts.push(m+' min');
  return parts.join(' ');
}

/**
 * Lee el valor numerico de un <input>, aceptando tanto el id
 * (string) como el elemento del DOM ya obtenido.
 *
 * @param {string|HTMLElement} elOrId - id del input, o el elemento
 * @returns {number} el valor como numero, o NaN si esta vacio/invalido
 */
export function val(elOrId){
  const e = typeof elOrId==='string' ? document.getElementById(elOrId) : elOrId;
  const v = parseFloat(e.value);
  return isFinite(v) ? v : NaN;
}

/**
 * Escribe texto plano dentro de un elemento, buscandolo por id.
 * No hace nada si el id no existe (evita errores en pantalla).
 *
 * @param {string} id   - id del elemento destino
 * @param {string} text - texto a colocar
 */
export function setText(id, text){ const e=document.getElementById(id); if(e) e.textContent=text; }

/**
 * Igual que setText, pero interpreta HTML (para insertar el
 * <span class="unit"> de las unidades, por ejemplo).
 *
 * @param {string} id   - id del elemento destino
 * @param {string} html - HTML a colocar
 */
export function setHTML(id, html){ const e=document.getElementById(id); if(e) e.innerHTML=html; }

/**
 * Devuelve el SVG (como texto) del icono de advertencia
 * usado en las notas de tipo 'note' dentro de las tarjetas.
 *
 * @returns {string} marcado SVG del icono
 */
export function warnIcon(){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>';
}
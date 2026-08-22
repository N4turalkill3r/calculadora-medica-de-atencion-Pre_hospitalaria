/**
 * Pestana: Biblioteca de medicamentos
 * ---------------------------------------------------------
 * Lista con buscador y filtro por familia farmacologica.
 * Los datos vienen de medicamentos-data.js (MEDICAMENTOS) y son
 * independientes de las calculadoras de bombas (Aminas/Sedantes).
 *
 * bibTitleCase / bibEscape / bibDrugCard son helpers PRIVADOS de
 * este modulo: no se exportan porque ningun otro archivo los usa
 * (buena practica: exportar solo lo que otros modulos necesitan).
 */
import { MEDICAMENTOS } from '../data/medicamentos-data.js';

// Palabras que NO se capitalizan al convertir 'VASOPRESORES' -> 'Vasopresores'
// (excepto si son la primera palabra). Helpers internos, no se exportan:
// nada fuera de este archivo los necesita.
const BIB_LOWER_WORDS = new Set(['de','la','el','y','e','en','del','a','o','u']);
function bibTitleCase(s){
  return s.toLowerCase().split(' ').map((w,i)=>{
    if(i>0 && BIB_LOWER_WORDS.has(w)) return w;
    return w.charAt(0).toUpperCase()+w.slice(1);
  }).join(' ');
}
// Evita que texto de la hoja de datos (que puede traer < > &) rompa el HTML
function bibEscape(s){
  if(!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
// Arma la tarjeta <details> de un medicamento (dosis, preparacion, etc.)
function bibDrugCard(med, familia){
  const doseBlocks = [];
  if(med.dosis_ataque) doseBlocks.push(`<div class="dose-block bolus"><span class="dose-block-label">Dosis de ataque (bolus)</span>${bibEscape(med.dosis_ataque)}</div>`);
  if(med.infusion) doseBlocks.push(`<div class="dose-block"><span class="dose-block-label">Infusión (bomba)</span>${bibEscape(med.infusion)}</div>`);
  const extra = [];
  if(med.preparacion) extra.push(`<div class="bib-field"><span class="bib-field-label">Preparación</span>${bibEscape(med.preparacion)}</div>`);
  if(med.consideraciones) extra.push(`<div class="bib-field"><span class="bib-field-label">Consideraciones</span>${bibEscape(med.consideraciones)}</div>`);
  if(med.mecanismo) extra.push(`<div class="bib-field"><span class="bib-field-label">Mecanismo de acción</span>${bibEscape(med.mecanismo)}</div>`);
  if(doseBlocks.length===0 && extra.length===0){
    extra.push(`<div class="bib-field">Sin datos adicionales en la hoja de origen.</div>`);
  }
  return `
    <details class="bib-card">
      <summary>
        <div class="bib-card-head">
          <span class="bib-name">${bibEscape(med.nombre)}</span>
          ${med.presentacion ? `<span class="bib-presentacion">${bibEscape(med.presentacion)}</span>` : ''}
        </div>
        <span class="bib-familia-tag">${bibTitleCase(familia)}</span>
      </summary>
      <div class="bib-card-body">
        ${doseBlocks.join('')}
        ${extra.join('')}
      </div>
    </details>
  `;
}

export function initBiblioteca(){
  const root = document.getElementById('tab-biblioteca');
  const totalMeds = MEDICAMENTOS.reduce((n,f)=>n+f.medicamentos.length,0);
  root.innerHTML = `
    <h1 class="section-title">Fármacos</h1>
    <p class="section-desc">Biblioteca de referencia — ${totalMeds} medicamentos en ${MEDICAMENTOS.length} familias farmacológicas. Fuente independiente de las calculadoras de bombas.</p>
    <input type="text" class="search-input" id="bib-search" placeholder="Buscar medicamento…" autocomplete="off">
    <div class="chip-row" id="bib-familias">
      <button class="chip active" data-familia="">Todas</button>
      ${MEDICAMENTOS.map(f=>`<button class="chip" data-familia="${bibEscape(f.familia)}">${bibTitleCase(f.familia)}</button>`).join('')}
    </div>
    <div id="bib-list"></div>
  `;

  // Estado local del buscador: filtro de familia + texto escrito
  let familiaActiva = '';
  let query = '';

  // Repinta la lista aplicando el filtro de familia y el texto de busqueda
  function render(){
    const q = query.trim().toLowerCase();
    let html = '';
    MEDICAMENTOS.forEach(f=>{
      if(familiaActiva && f.familia !== familiaActiva) return;
      const meds = f.medicamentos.filter(m => !q || m.nombre.toLowerCase().includes(q));
      meds.forEach(m=>{ html += bibDrugCard(m, f.familia); });
    });
    document.getElementById('bib-list').innerHTML = html || `<p class="bib-empty">Sin resultados para tu búsqueda.</p>`;
  }

  root.querySelector('#bib-familias').addEventListener('click', e=>{
    const b = e.target.closest('.chip'); if(!b) return;
    familiaActiva = b.dataset.familia;
    root.querySelectorAll('#bib-familias .chip').forEach(x=>x.classList.toggle('active', x===b));
    render();
  });
  document.getElementById('bib-search').addEventListener('input', e=>{
    query = e.target.value;
    render();
  });

  render();
}
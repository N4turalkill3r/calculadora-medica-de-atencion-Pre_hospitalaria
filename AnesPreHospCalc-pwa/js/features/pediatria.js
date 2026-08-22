/**
 * Pestana: Pediatria
 * ---------------------------------------------------------
 * Agrupa 3 sub-calculadoras independientes que comparten la
 * misma pestana:
 *   1. Peso estimado por rango de edad (brackets PESO_EDAD)
 *   2. Longitud del tubo endotraqueal, 3 formulas (TOT_LONGITUD)
 *   3. Diametro del tubo endotraqueal para mayores de 2 anios
 */
import { PESO_EDAD, TOT_LONGITUD, TOT_REF } from '../data/pediatria-data.js';
import { val, fmt, setHTML, warnIcon } from '../utils/dom-helpers.js';

export function initPediatria(){
  const root = document.getElementById('tab-pediatria');
  root.innerHTML = `
    <h1 class="section-title">Pediatría</h1>
    <p class="section-desc">Peso estimado por edad y selección de vía aérea.</p>

    <div class="card">
      <h2 class="card-title">Peso estimado por edad</h2>
      <div class="field">
        <label>Rango de edad</label>
        <div class="chip-row" id="pe-brackets">
          ${PESO_EDAD.map(b=>`<button class="chip" data-id="${b.id}">${b.label}</button>`).join('')}
        </div>
      </div>
      <div id="pe-note-slot"></div>
      <div class="field" id="pe-age-wrap">
        <label id="pe-age-label">Edad</label>
        <input type="number" inputmode="decimal" id="pe-age-input">
      </div>
      <div class="hint" id="pe-formula-slot"></div>
    </div>
    <div class="readout">
      <div class="readout-label">Peso estimado</div>
      <div class="readout-value" id="pe-result">— <span class="unit">kg</span></div>
    </div>

    <div class="card">
      <h2 class="card-title">Longitud de tubo (TOT)</h2>
      ${TOT_LONGITUD.map((t,i)=>`
        <div class="mini-calc">
          <div class="field">
            <label>${t.inputLabel} — ${t.label}</label>
            <input type="number" inputmode="decimal" class="tot-long-input" data-id="${t.id}" value="${t.default}">
          </div>
          <div class="readout secondary"><div class="readout-label">Longitud</div><div class="readout-value" data-result="${t.id}">— <span class="unit">cm</span></div></div>
        </div>
        ${i<TOT_LONGITUD.length-1 ? '<hr class="divider">' : ''}
      `).join('')}
    </div>

    <div class="card">
      <h2 class="card-title">Diámetro de tubo (&gt;2 años)</h2>
      <div class="field">
        <label>Edad (años)</label>
        <input type="number" inputmode="decimal" id="tot-diam-edad" value="12">
      </div>
      <div class="readout secondary"><div class="readout-label">Sin balón</div><div class="readout-value" id="tot-sinbalon">— <span class="unit">mm</span></div></div>
      <div class="readout secondary"><div class="readout-label">Con balón</div><div class="readout-value" id="tot-conbalon">— <span class="unit">mm</span></div></div>
      <details class="ref-block">
        <summary>Tabla de referencia (tubo y hoja de laringoscopio) por edad</summary>
        <table class="ref-table">
          <thead><tr><th>Edad</th><th>TOT (mm)</th><th>Palas</th></tr></thead>
          <tbody>${TOT_REF.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody>
        </table>
      </details>
    </div>
  `;

  // ===== Sub-calculadora 1: Peso estimado por edad =====
  let bracket = PESO_EDAD[1];
  function selectBracket(id){
    bracket = PESO_EDAD.find(b=>b.id===id) || PESO_EDAD[0];
    root.querySelectorAll('#pe-brackets .chip').forEach(b=>b.classList.toggle('active', b.dataset.id===bracket.id));

    const noteSlot = document.getElementById('pe-note-slot');
    noteSlot.innerHTML = bracket.note ? `<div class="note">${warnIcon()}<span>${bracket.note}</span></div>` : '';

    const ageWrap = document.getElementById('pe-age-wrap');
    const formulaSlot = document.getElementById('pe-formula-slot');
    if(bracket.fixed !== undefined){
      ageWrap.style.display = 'none';
      formulaSlot.textContent = '';
      setHTML('pe-result', fmt(bracket.fixed,2)+' <span class="unit">kg</span>');
    } else {
      ageWrap.style.display = '';
      document.getElementById('pe-age-label').textContent = bracket.ageUnit;
      document.getElementById('pe-age-input').value = bracket.ageDefault;
      formulaSlot.textContent = bracket.formula;
      calcPeso();
    }
  }
  root.querySelector('#pe-brackets').addEventListener('click', e=>{
    const btn = e.target.closest('.chip'); if(!btn) return;
    selectBracket(btn.dataset.id);
  });
  document.getElementById('pe-age-input').addEventListener('input', calcPeso);
  function calcPeso(){
    if(bracket.fixed !== undefined) return;
    const edad = val('pe-age-input');
    if(isNaN(edad)){ setHTML('pe-result','— <span class="unit">kg</span>'); return; }
    setHTML('pe-result', fmt(bracket.fn(edad),2)+' <span class="unit">kg</span>');
  }
  selectBracket('m3_12');

  // ===== Sub-calculadora 2: Longitud del tubo (TOT) =====
  // Tres formulas independientes, una por cada input .tot-long-input
  root.querySelectorAll('.tot-long-input').forEach(inp=>{
    inp.addEventListener('input', ()=>{
      const cfg = TOT_LONGITUD.find(t=>t.id===inp.dataset.id);
      const v = val(inp);
      const out = root.querySelector(`[data-result="${cfg.id}"]`);
      out.innerHTML = isNaN(v) ? '— <span class="unit">cm</span>' : fmt(cfg.fn(v),1)+' <span class="unit">cm</span>';
    });
    inp.dispatchEvent(new Event('input'));
  });

  // ===== Sub-calculadora 3: Diametro del tubo (TOT), >2 anios =====
  document.getElementById('tot-diam-edad').addEventListener('input', calcDiam);
  function calcDiam(){
    const edad = val('tot-diam-edad');
    if(isNaN(edad)){
      setHTML('tot-sinbalon','— <span class="unit">mm</span>');
      setHTML('tot-conbalon','— <span class="unit">mm</span>');
      return;
    }
    setHTML('tot-sinbalon', fmt(edad/4+4,1)+' <span class="unit">mm</span>');
    setHTML('tot-conbalon', fmt(edad/4+3.5,1)+' <span class="unit">mm</span>');
  }
  calcDiam();
}
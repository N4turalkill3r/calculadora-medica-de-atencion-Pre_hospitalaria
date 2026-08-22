/**
 * Pestana: Oxigeno
 * ---------------------------------------------------------
 * Estima la duracion (h/min) de un cilindro de oxigeno segun
 * la presion leida en el manometro y el flujo prescrito.
 *
 * Formula:
 *   volumen(mL) = presion(psi) x constante_del_cilindro
 *   duracion(min) = (volumen + flujo) / flujo
 */
import { CILINDROS } from '../data/oxigeno-data.js';
import { val, setText, setHTML, fmt, fmtDur } from '../utils/dom-helpers.js';

export function initOxigeno(){
  const root = document.getElementById('tab-oxigeno');

  // 1) Construir el HTML de la pestana una sola vez (plantilla + datos de CILINDROS)
  root.innerHTML = `
    <h1 class="section-title">Oxígeno</h1>
    <p class="section-desc">Duración estimada de un cilindro según presión de manómetro y flujo prescrito.</p>
    <div class="card">
      <div class="field">
        <label>Cilindro</label>
        <div class="chip-row" id="o2-cilindros">
          ${CILINDROS.map(c=>`<button class="chip" data-id="${c.id}">${c.label}</button>`).join('')}
        </div>
      </div>
      <div class="field">
        <label>Presión del manómetro (psi)</label>
        <input type="number" inputmode="decimal" id="o2-presion" value="2400">
      </div>
      <div class="field">
        <label>Flujo prescrito (L/min)</label>
        <input type="number" inputmode="decimal" id="o2-flujo" value="15">
      </div>
    </div>
    <div class="readout">
      <div class="readout-label">Duración estimada</div>
      <div class="readout-value" id="o2-duracion">—</div>
    </div>
    <div class="readout secondary">
      <div class="readout-label">Volumen disponible</div>
      <div class="readout-value" id="o2-volumen">— <span class="unit">mL</span></div>
    </div>
    <details class="ref-block">
      <summary>Tabla de referencia de cilindros</summary>
      <table class="ref-table">
        <thead><tr><th>Cilindro</th><th>Volumen (mL)</th><th>Constante</th></tr></thead>
        <tbody>${CILINDROS.map(c=>`<tr><td>${c.label}</td><td>${c.volumenRef}</td><td>${c.constante}</td></tr>`).join('')}</tbody>
      </table>
    </details>
  `;

  // 2) Estado local de esta pestana: que cilindro esta seleccionado ahora mismo
  let cilindro = CILINDROS[0];
  function selectCilindro(id){
    cilindro = CILINDROS.find(c=>c.id===id) || CILINDROS[0];
    root.querySelectorAll('#o2-cilindros .chip').forEach(b=>b.classList.toggle('active', b.dataset.id===cilindro.id));
    calc();
  }
  root.querySelector('#o2-cilindros').addEventListener('click', e=>{
    const btn = e.target.closest('.chip'); if(!btn) return;
    selectCilindro(btn.dataset.id);
  });
  ['o2-presion','o2-flujo'].forEach(id=>document.getElementById(id).addEventListener('input', calc));

  // 3) Calculo principal: duracion = (volumen disponible + flujo) / flujo
  function calc(){
    const presion = val('o2-presion');
    const flujo = val('o2-flujo');
    if(isNaN(presion) || isNaN(flujo) || flujo<=0){
      setText('o2-duracion','—');
      setHTML('o2-volumen','— <span class="unit">mL</span>');
      return;
    }
    const volumen = presion * cilindro.constante;
    const durMin = (volumen + flujo) / flujo;
    setText('o2-duracion', fmtDur(durMin/60));
    setHTML('o2-volumen', fmt(volumen,0)+' <span class="unit">mL</span>');
  }
  // Cilindro por defecto al abrir la pestana
  selectCilindro('23');
}
// nose porque pero me suma 1 numero al final del calculo en la suma//
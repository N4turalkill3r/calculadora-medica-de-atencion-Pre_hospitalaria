/**
 * Pestana: Sedantes
 * ---------------------------------------------------------
 * Sedoanalgesia y bloqueo neuromuscular: calcula la velocidad
 * de infusion (mL/h) de una bomba a partir de peso, dosis
 * objetivo, concentracion y volumen total de la bolsa.
 *
 * El selector #sed-modo cambia la unidad de la dosis objetivo
 * entre mcg/kg/h y mcg/kg/min (SEDANTES_H vs SEDANTES_MIN).
 * Incluye ademas un conversor rapido de mg a mcg.
 */
import { SEDANTES_H, SEDANTES_MIN } from '../data/sedantes-data.js';
import { val, setText, setHTML, fmt } from '../utils/dom-helpers.js';

export function initSedantes(){
  const root = document.getElementById('tab-sedantes');
  root.innerHTML = `
    <h1 class="section-title">Sedantes</h1>
    <p class="section-desc">Sedoanalgesia y relajación neuromuscular — velocidad de infusión.</p>
    <div class="segmented" id="sed-modo">
      <button data-modo="h" class="active">mcg/kg/h</button>
      <button data-modo="min">mcg/kg/min</button>
    </div>
    <div id="sed-content"></div>
    <div class="card">
      <h2 class="card-title">Convertir mg → mcg</h2>
      <div class="field"><label>mg</label><input type="number" inputmode="decimal" id="sed-mg" value="1"></div>
      <div class="readout secondary"><div class="readout-label">mcg</div><div class="readout-value" id="sed-mcg">—</div></div>
    </div>
  `;

  document.getElementById('sed-mg').addEventListener('input', ()=>{
    const mg = val('sed-mg');
    setText('sed-mcg', isNaN(mg) ? '—' : fmt(mg*1000,0));
  });
  document.getElementById('sed-mg').dispatchEvent(new Event('input'));

  root.querySelector('#sed-modo').addEventListener('click', e=>{
    const b=e.target.closest('button'); if(!b) return;
    root.querySelectorAll('#sed-modo button').forEach(x=>x.classList.toggle('active', x===b));
    renderSedContent(b.dataset.modo);
  });

  // Redibuja el formulario segun la unidad elegida (mcg/kg/h o mcg/kg/min);
  // 'timeFactor' ajusta la formula segun la unidad de tiempo.
  function renderSedContent(modo){
    const list = modo==='h' ? SEDANTES_H : SEDANTES_MIN;
    const unidad = modo==='h' ? 'mcg/kg/h' : 'mcg/kg/min';
    const timeFactor = modo==='h' ? 1 : 60;
    const c = document.getElementById('sed-content');
    c.innerHTML = `
      <div class="field">
        <label>Fármaco</label>
        <div class="chip-row" id="sed-drogas">${list.map(d=>`<button class="chip" data-id="${d.id}">${d.label}</button>`).join('')}</div>
      </div>
      <div class="card">
        <div class="field"><label>Peso del paciente (kg)</label><input type="number" inputmode="decimal" id="sed-peso" placeholder="Ingresa el peso"></div>
        <div class="field"><label>Dosis objetivo (${unidad})</label><input type="number" inputmode="decimal" step="0.01" id="sed-dosis"></div>
        <div class="field"><label>Concentración total en la bolsa (mcg)</label><input type="number" inputmode="decimal" id="sed-conc"></div>
        <div class="field"><label>Volumen total de la bolsa (mL)</label><input type="number" inputmode="decimal" id="sed-vol"></div>
      </div>
      <div class="readout"><div class="readout-label">Velocidad de infusión</div><div class="readout-value" id="sed-rate">— <span class="unit">mL/h</span></div></div>
    `;
    let drug = list[0];
    function selectDrug(id){
      drug = list.find(d=>d.id===id) || list[0];
      c.querySelectorAll('#sed-drogas .chip').forEach(b=>b.classList.toggle('active', b.dataset.id===drug.id));
      document.getElementById('sed-dosis').value = drug.dosis;
      document.getElementById('sed-conc').value = drug.conc;
      document.getElementById('sed-vol').value = drug.vol;
      calc();
    }
    c.querySelector('#sed-drogas').addEventListener('click', e=>{ const b=e.target.closest('.chip'); if(b) selectDrug(b.dataset.id); });
    document.getElementById('sed-peso').addEventListener('input', calc);
    ['sed-dosis','sed-conc','sed-vol'].forEach(id=>document.getElementById(id).addEventListener('input', calc));
    function calc(){
      // velocidad(mL/h) = (dosis x peso x volumen x timeFactor) / concentracion
      const peso=val('sed-peso'), dosis=val('sed-dosis'), conc=val('sed-conc'), vol=val('sed-vol');
      if(isNaN(peso)||isNaN(dosis)||isNaN(conc)||isNaN(vol)||conc<=0){
        setHTML('sed-rate','— <span class="unit">mL/h</span>');
        return;
      }
      const rate = (dosis*peso*vol*timeFactor)/conc;
      setHTML('sed-rate', fmt(rate,2)+' <span class="unit">mL/h</span>');
    }
    selectDrug(list[0].id);
  }
  renderSedContent('h');
}
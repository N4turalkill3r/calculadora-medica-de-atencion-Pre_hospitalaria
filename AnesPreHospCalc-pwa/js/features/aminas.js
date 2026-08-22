/**
 * Pestana: Aminas (drogas vasoactivas)
 * ---------------------------------------------------------
 * Tiene 2 modos, elegidos con el selector #am-modo:
 *   - Pediatria: calcula cuanto farmaco puro + diluyente cargar
 *     en una jeringa para una mezcla de 24 h.
 *   - Adulto: calcula la velocidad de infusion (mL/h) para una
 *     bolsa ya preparada, y permite verificar la dosis real
 *     entregada si la velocidad programada en la bomba difiere.
 */
import { AMINAS_PED, AMINAS_ADULTO } from '../data/aminas-data.js';
import { val, setText, setHTML, fmt, fmtDur } from '../utils/dom-helpers.js';

export function initAminas(){
  const root = document.getElementById('tab-aminas');
  root.innerHTML = `
    <h1 class="section-title">Aminas</h1>
    <p class="section-desc">Drogas vasoactivas — preparación de mezcla y velocidad de infusión.</p>
    <div class="segmented" id="am-modo">
      <button data-modo="ped" class="active">Pediatría</button>
      <button data-modo="adulto">Adulto</button>
    </div>
    <div id="am-content"></div>
  `;

  root.querySelector('#am-modo').addEventListener('click', e=>{
    const b=e.target.closest('button'); if(!b) return;
    root.querySelectorAll('#am-modo button').forEach(x=>x.classList.toggle('active', x===b));
    renderAminasContent(b.dataset.modo);
  });

  // Redibuja el formulario segun el modo elegido (pediatria|adulto);
  // cada modo tiene inputs y formula de calculo distintos.
  function renderAminasContent(modo){
    const c = document.getElementById('am-content');
    if(modo==='ped'){
      // ---- Modo Pediatria: mL de farmaco + diluyente para bolsa de 24/48 mL ----
      c.innerHTML = `
        <div class="field">
          <label>Fármaco</label>
          <div class="chip-row" id="am-ped-drogas">${AMINAS_PED.map(d=>`<button class="chip" data-id="${d.id}">${d.label}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label>Vía</label>
          <div class="segmented" id="am-ped-via">
            <button data-via="cvc" class="active">CVC (bolsa 24 mL)</button>
            <button data-via="per">Periférico (bolsa 48 mL)</button>
          </div>
        </div>
        <div class="card">
          <div class="field"><label>Peso del paciente (kg)</label><input type="number" inputmode="decimal" id="am-ped-peso" placeholder="Ingresa el peso"></div>
          <div class="field"><label>Dosis objetivo (mcg/kg/min)</label><input type="number" inputmode="decimal" step="0.01" id="am-ped-dosis"></div>
          <div class="field"><label>Concentración del vial (mcg/mL)</label><input type="number" inputmode="decimal" id="am-ped-conc"></div>
        </div>
        <p class="hint" id="am-ped-nota"></p>
        <div class="readout"><div class="readout-label">Fármaco a cargar en la jeringa</div><div class="readout-value" id="am-ped-mlfarmaco">— <span class="unit">mL</span></div></div>
        <div class="readout secondary"><div class="readout-label">Diluyente a completar</div><div class="readout-value" id="am-ped-mldiluyente">— <span class="unit">mL</span></div></div>
        <div class="readout secondary"><div class="readout-label">Volumen total de la mezcla</div><div class="readout-value" id="am-ped-total">— <span class="unit">mL</span></div></div>
      `;
      let drug = AMINAS_PED[0], via='cvc';
      function selectDrug(id){
        drug = AMINAS_PED.find(d=>d.id===id) || AMINAS_PED[0];
        c.querySelectorAll('#am-ped-drogas .chip').forEach(b=>b.classList.toggle('active', b.dataset.id===drug.id));
        applyDefaults();
      }
      function selectVia(v){
        via = v;
        c.querySelectorAll('#am-ped-via button').forEach(b=>b.classList.toggle('active', b.dataset.via===v));
        applyDefaults();
      }
      function applyDefaults(){
        document.getElementById('am-ped-dosis').value = via==='cvc' ? drug.cvcDosis : drug.perDosis;
        document.getElementById('am-ped-conc').value = via==='cvc' ? drug.cvcConc : drug.perConc;
        calc();
      }
      c.querySelector('#am-ped-drogas').addEventListener('click', e=>{ const b=e.target.closest('.chip'); if(b) selectDrug(b.dataset.id); });
      c.querySelector('#am-ped-via').addEventListener('click', e=>{ const b=e.target.closest('button'); if(b) selectVia(b.dataset.via); });
      document.getElementById('am-ped-peso').addEventListener('input', calc);
      ['am-ped-dosis','am-ped-conc'].forEach(id=>document.getElementById(id).addEventListener('input', calc));

      function calc(){
        // mlFarmaco = (dosis x peso x 1440 min/dia) / concentracion
        const totalBolsa = via==='cvc' ? 24 : 48;
        const velFija = via==='cvc' ? '1 mL/h' : '2 mL/h';
        setHTML('am-ped-nota', `Mezcla para 24 h · velocidad fija de referencia: <strong>${velFija}</strong> · bolsa total: <strong>${totalBolsa} mL</strong>`);
        const peso = val('am-ped-peso'), dosis = val('am-ped-dosis'), conc = val('am-ped-conc');
        if(isNaN(peso) || isNaN(dosis) || isNaN(conc) || conc<=0){
          setHTML('am-ped-mlfarmaco','— <span class="unit">mL</span>');
          setHTML('am-ped-mldiluyente','— <span class="unit">mL</span>');
          setHTML('am-ped-total','— <span class="unit">mL</span>');
          return;
        }
        const mlFarmaco = (dosis*peso*1440)/conc;
        const mlDiluyente = totalBolsa - mlFarmaco;
        setHTML('am-ped-mlfarmaco', fmt(mlFarmaco,2)+' <span class="unit">mL</span>');
        setHTML('am-ped-mldiluyente', fmt(mlDiluyente,2)+' <span class="unit">mL</span>');
        setHTML('am-ped-total', fmt(totalBolsa,0)+' <span class="unit">mL</span>');
      }
      selectDrug('epi');
    } else {
      // ---- Modo Adulto: velocidad de infusion (mL/h) + verificacion de dosis real ----
      c.innerHTML = `
        <div class="field">
          <label>Fármaco</label>
          <div class="chip-row" id="am-ad-drogas">${AMINAS_ADULTO.map(d=>`<button class="chip" data-id="${d.id}">${d.label}</button>`).join('')}</div>
        </div>
        <div class="card">
          <div class="field"><label>Peso del paciente (kg)</label><input type="number" inputmode="decimal" id="am-ad-peso" placeholder="Ingresa el peso"></div>
          <div class="field"><label>Dosis objetivo (mcg/kg/min)</label><input type="number" inputmode="decimal" step="0.01" id="am-ad-dosis"></div>
          <div class="field"><label>Concentración total en la bolsa (mcg)</label><input type="number" inputmode="decimal" id="am-ad-conc"></div>
          <div class="field"><label>Volumen total de la bolsa (mL)</label><input type="number" inputmode="decimal" id="am-ad-vol"></div>
        </div>
        <div class="readout"><div class="readout-label">Velocidad de infusión</div><div class="readout-value" id="am-ad-rate">— <span class="unit">mL/h</span></div></div>

        <div class="card">
          <h2 class="card-title">Verificar dosis real en bomba</h2>
          <div class="field"><label>Velocidad programada (mL/h)</label><input type="number" inputmode="decimal" id="am-ad-ratereal" placeholder="Si difiere de la calculada"></div>
          <div class="readout secondary"><div class="readout-label">Dosis real entregada</div><div class="readout-value" id="am-ad-dosisreal">— <span class="unit">mcg/kg/min</span></div></div>
          <div class="readout secondary"><div class="readout-label">Duración estimada de la mezcla</div><div class="readout-value" id="am-ad-duracion">—</div></div>
        </div>
      `;
      let drug = AMINAS_ADULTO[0];
      function selectDrug(id){
        drug = AMINAS_ADULTO.find(d=>d.id===id) || AMINAS_ADULTO[0];
        c.querySelectorAll('#am-ad-drogas .chip').forEach(b=>b.classList.toggle('active', b.dataset.id===drug.id));
        document.getElementById('am-ad-dosis').value = drug.dosis;
        document.getElementById('am-ad-conc').value = drug.conc;
        document.getElementById('am-ad-vol').value = drug.vol;
        document.getElementById('am-ad-ratereal').value = '';
        calc();
      }
      c.querySelector('#am-ad-drogas').addEventListener('click', e=>{ const b=e.target.closest('.chip'); if(b) selectDrug(b.dataset.id); });
      document.getElementById('am-ad-peso').addEventListener('input', calc);
      ['am-ad-dosis','am-ad-conc','am-ad-vol','am-ad-ratereal'].forEach(id=>document.getElementById(id).addEventListener('input', calc));

      // lastRate guarda la ultima velocidad calculada, para poder
      // verificar la dosis real aunque el usuario no toque 'ratereal'
      let lastRate = NaN;
      function calc(){
        const peso=val('am-ad-peso'), dosis=val('am-ad-dosis'), conc=val('am-ad-conc'), vol=val('am-ad-vol');
        if(isNaN(peso)||isNaN(dosis)||isNaN(conc)||isNaN(vol)||conc<=0){
          setHTML('am-ad-rate','— <span class="unit">mL/h</span>');
          lastRate = NaN;
        } else {
          lastRate = (dosis*peso*60*vol)/conc;
          setHTML('am-ad-rate', fmt(lastRate,2)+' <span class="unit">mL/h</span>');
        }
        const rateRealInput = val('am-ad-ratereal');
        const rateReal = isNaN(rateRealInput) ? lastRate : rateRealInput;
        if(isNaN(peso)||isNaN(conc)||isNaN(vol)||isNaN(rateReal)||peso<=0||vol<=0){
          setHTML('am-ad-dosisreal','— <span class="unit">mcg/kg/min</span>');
          setText('am-ad-duracion','—');
          return;
        }
        const dosisReal = (rateReal*conc)/(peso*60*vol);
        setHTML('am-ad-dosisreal', fmt(dosisReal,3)+' <span class="unit">mcg/kg/min</span>');
        setText('am-ad-duracion', rateReal>0 ? fmtDur(vol/rateReal) : '—');
      }
      selectDrug('nora');
    }
  }
  renderAminasContent('ped');
}
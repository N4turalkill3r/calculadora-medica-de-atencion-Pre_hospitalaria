/**
 * Pestana: Peso Ideal
 * ---------------------------------------------------------
 * Dos metodos independientes para estimar el peso a usar en
 * dosificacion por volumen tidal (ventilacion protectora):
 *   1. Formula de Devine (a partir de la talla en cm)
 *   2. Metodo talla^2 x factor (a partir de la talla en m)
 */
import { PESO_IDEAL_DEVINE, PESO_IDEAL_BMI } from '../data/peso-ideal-data.js';
import { val, fmt, setHTML } from '../utils/dom-helpers.js';

export function initPesoIdeal(){
  const root = document.getElementById('tab-pesoideal');
  root.innerHTML = `
    <h1 class="section-title">Peso Ideal</h1>
    <p class="section-desc">Para dosificación por volumen tidal (ventilación protectora).</p>

    <div class="card">
      <h2 class="card-title">Peso predicho (fórmula de Devine)</h2>
      <div class="field">
        <label>Sexo</label>
        <div class="segmented" id="pi-dev-sexo">
          <button data-sexo="Hombre" class="active">Hombre</button>
          <button data-sexo="Mujer">Mujer</button>
        </div>
      </div>
      <div class="field"><label>Talla (cm)</label><input type="number" inputmode="decimal" id="pi-dev-talla" value="170"></div>
      <div class="readout"><div class="readout-label">Peso predicho</div><div class="readout-value" id="pi-dev-peso">— <span class="unit">kg</span></div></div>
      <div class="field"><label>Volumen tidal objetivo (mL/kg)</label><input type="number" inputmode="decimal" step="0.5" id="pi-dev-dosis" value="7"></div>
      <div class="readout secondary"><div class="readout-label">Volumen tidal</div><div class="readout-value" id="pi-dev-vt">— <span class="unit">mL</span></div></div>
    </div>

    <div class="card">
      <h2 class="card-title">Peso ideal (talla² × factor)</h2>
      <div class="field">
        <label>Sexo</label>
        <div class="segmented" id="pi-bmi-sexo">
          <button data-sexo="Hombre" class="active">Hombre</button>
          <button data-sexo="Mujer">Mujer</button>
        </div>
      </div>
      <div class="field"><label>Talla (m)</label><input type="number" inputmode="decimal" step="0.01" id="pi-bmi-talla" value="1.70"></div>
      <div class="readout"><div class="readout-label">Peso ideal</div><div class="readout-value" id="pi-bmi-peso">— <span class="unit">kg</span></div></div>
      <div class="field"><label>Volumen tidal objetivo (mL/kg)</label><input type="number" inputmode="decimal" step="0.5" id="pi-bmi-dosis" value="7"></div>
      <div class="readout secondary"><div class="readout-label">Volumen tidal</div><div class="readout-value" id="pi-bmi-vt">— <span class="unit">mL</span></div></div>
    </div>
  `;

  // Estado local: sexo seleccionado en cada una de las 2 calculadoras
  let devSexo='Hombre', bmiSexo='Hombre';
  root.querySelector('#pi-dev-sexo').addEventListener('click', e=>{
    const b=e.target.closest('button'); if(!b) return;
    devSexo=b.dataset.sexo;
    root.querySelectorAll('#pi-dev-sexo button').forEach(x=>x.classList.toggle('active', x===b));
    calcDev();
  });
  root.querySelector('#pi-bmi-sexo').addEventListener('click', e=>{
    const b=e.target.closest('button'); if(!b) return;
    bmiSexo=b.dataset.sexo;
    root.querySelectorAll('#pi-bmi-sexo button').forEach(x=>x.classList.toggle('active', x===b));
    calcBmi();
  });
  ['pi-dev-talla','pi-dev-dosis'].forEach(id=>document.getElementById(id).addEventListener('input', calcDev));
  ['pi-bmi-talla','pi-bmi-dosis'].forEach(id=>document.getElementById(id).addEventListener('input', calcBmi));

  // Formula de Devine: peso predicho a partir de la talla + constante por sexo
  function calcDev(){
    const talla = val('pi-dev-talla');
    const dosis = val('pi-dev-dosis');
    if(isNaN(talla)){ setHTML('pi-dev-peso','— <span class="unit">kg</span>'); setHTML('pi-dev-vt','— <span class="unit">mL</span>'); return; }
    const peso = ((talla-152.4)*0.91) + PESO_IDEAL_DEVINE[devSexo];
    setHTML('pi-dev-peso', fmt(peso,2)+' <span class="unit">kg</span>');
    setHTML('pi-dev-vt', isNaN(dosis) ? '— <span class="unit">mL</span>' : fmt(peso*dosis,1)+' <span class="unit">mL</span>');
  }
  // Formula talla^2 x factor por sexo
  function calcBmi(){
    const talla = val('pi-bmi-talla');
    const dosis = val('pi-bmi-dosis');
    if(isNaN(talla)){ setHTML('pi-bmi-peso','— <span class="unit">kg</span>'); setHTML('pi-bmi-vt','— <span class="unit">mL</span>'); return; }
    const peso = Math.pow(talla,2) * PESO_IDEAL_BMI[bmiSexo];
    setHTML('pi-bmi-peso', fmt(peso,2)+' <span class="unit">kg</span>');
    setHTML('pi-bmi-vt', isNaN(dosis) ? '— <span class="unit">mL</span>' : fmt(peso*dosis,1)+' <span class="unit">mL</span>');
  }
  calcDev(); calcBmi();
}
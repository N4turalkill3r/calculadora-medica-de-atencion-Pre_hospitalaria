/**
 * Datos de referencia - Aminas (drogas vasoactivas)
 * ---------------------------------------------------------
 * AMINAS_PED: dosis/concentracion por defecto en pediatria,
 *   separadas por via CVC (bolsa 24 mL) y Periferica (bolsa 48 mL).
 *
 * AMINAS_ADULTO: concentracion total en bolsa, volumen de bolsa
 *   y dosis objetivo por defecto, para adultos.
 */
export const AMINAS_PED = [
  {id:'epi', label:'Epinefrina', cvcConc:1000, cvcDosis:0.2, perConc:1000, perDosis:0.1},
  {id:'nora', label:'Noradrenalina', cvcConc:1000, cvcDosis:0.1, perConc:1000, perDosis:0.1},
  {id:'dopa', label:'Dopamina', cvcConc:40000, cvcDosis:5, perConc:40000, perDosis:5},
  {id:'dobu', label:'Dobutamina', cvcConc:12500, cvcDosis:2, perConc:12500, perDosis:2},
  {id:'manual', label:'Personalizado', cvcConc:1000, cvcDosis:1, perConc:1000, perDosis:1},
];

export const AMINAS_ADULTO = [
  {id:'nora', label:'Noradrenalina', conc:8000, vol:50, dosis:0.1},
  {id:'dopa', label:'Dopamina', conc:200000, vol:50, dosis:1},
  {id:'dobu', label:'Dobutamina', conc:250000, vol:50, dosis:5},
  {id:'epi', label:'Epinefrina', conc:5000, vol:50, dosis:0.05},
  {id:'manual', label:'Personalizado', conc:16000, vol:100, dosis:0.1},
];
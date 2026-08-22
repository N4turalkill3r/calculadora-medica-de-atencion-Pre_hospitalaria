/**
 * Datos de referencia - Pediatria
 * ---------------------------------------------------------
 * PESO_EDAD: brackets de edad para estimar peso. Cada bracket
 *   tiene 'fixed' (peso fijo, ej. recien nacido) O bien
 *   'fn' (formula que recibe la edad y devuelve el peso en kg).
 *
 * TOT_LONGITUD: formulas para estimar la longitud del tubo
 *   oro/nasotraqueal (TOT) segun 3 metodos distintos.
 *
 * TOT_REF: tabla de referencia (no editable) de diametro de
 *   tubo y numero de hoja de laringoscopio por grupo de edad.
 */
export const PESO_EDAD = [
  {id:'rn', label:'Recién nacido', fixed:3.25},
  {id:'m3_12', label:'3–12 meses', ageUnit:'Edad (meses)', ageDefault:9,
    fn:e=>e/2+4, formula:'Peso = Edad(meses) ÷ 2 + 4'},
  {id:'a1_6', label:'1–6 años', ageUnit:'Edad (años)', ageDefault:5,
    fn:e=>e*2+8, formula:'Peso = Edad(años) × 2 + 8'},
  {id:'a7_12', label:'7–12 años', ageUnit:'Edad (años)', ageDefault:12,
    fn:e=>e*7/2-5, formula:'Peso = Edad(años) × 7 ÷ 2 − 5'},
  {id:'a9_10', label:'9–10 años', ageUnit:'Edad (años)', ageDefault:10,
    fn:e=>e*2+10, formula:'Peso = Edad(años) × 2 + 10'},
  {id:'a11_13', label:'11–13 años', ageUnit:'Edad (años)', ageDefault:12,
    fn:e=>e*2+13, formula:'Peso = Edad(años) × 2 + 13'},
];

export const TOT_LONGITUD = [
  {id:'diam', label:'Diámetro interno × 3', unit:'mm', inputLabel:'Diámetro interno (mm)', default:7, fn:v=>v*3},
  {id:'edad2', label:'Edad ÷ 2 + 12', unit:'años', inputLabel:'Edad (años)', default:10, fn:v=>v/2+12},
  {id:'edad6', label:'>2 años: Edad + 6', unit:'años', inputLabel:'Edad (años)', default:7, fn:v=>v+6},
];

export const TOT_REF = [
  ['RN prematuro','3','0'],
  ['RN de término','3.5','1'],
  ['Lactante','3.5 – 4.0','1'],
  ['1–2 años','4.0 – 4.5','1'],
  ['3–12 años','—','2'],
  ['>12 años','—','3'],
];
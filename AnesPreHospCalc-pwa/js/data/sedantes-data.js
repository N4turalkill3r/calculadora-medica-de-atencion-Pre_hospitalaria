/**
 * Datos de referencia - Sedantes / bloqueo neuromuscular
 * ---------------------------------------------------------
 * SEDANTES_H:   farmacos dosificados en mcg/kg/HORA.
 * SEDANTES_MIN: farmacos dosificados en mcg/kg/MINUTO.
 */
export const SEDANTES_H = [
  {id:'midazolam', label:'Midazolam', dosis:0.1, vol:100, conc:60},
  {id:'fentanilo', label:'Fentanilo', dosis:3, vol:50, conc:1000},
  {id:'manual', label:'Personalizado', dosis:1, vol:50, conc:50},
];

export const SEDANTES_MIN = [
  {id:'cisatracurio', label:'Cisatracurio', dosis:3, vol:25, conc:50000},
  {id:'ketamina', label:'Ketamina', dosis:5, vol:50, conc:50000},
  {id:'propofol', label:'Propofol', dosis:25, vol:40, conc:400000},
  {id:'remifentanil', label:'Remifentanil', dosis:0.1, vol:50, conc:5000},
  {id:'manual', label:'Personalizado', dosis:2, vol:25, conc:50000},
];
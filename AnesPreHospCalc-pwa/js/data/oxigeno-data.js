/**
 * Datos de referencia - Cilindros de oxigeno
 * ---------------------------------------------------------
 * Cada objeto describe un tamano de cilindro con su
 * 'constante' (factor para estimar el volumen disponible
 * a partir de la presion del manometro) y un volumen de
 * referencia a presion llena, usado solo en la tabla visual.
 *
 * Fuente: verificado contra Mis_Calculadoras_APH.xlsx
 */
export const CILINDROS = [
  {id:'23', label:'P.c 23', constante:0.32, volumenRef:672},
  {id:'50', label:'P.c 50', constante:0.70, volumenRef:1470},
  {id:'60', label:'P.c 60', constante:0.94, volumenRef:1974},
  {id:'110', label:'P.c 110', constante:1.55, volumenRef:3255},
  {id:'220', label:'P.c 220', constante:3.11, volumenRef:6531},
  {id:'370', label:'P.c 370', constante:5.24, volumenRef:11000},
];
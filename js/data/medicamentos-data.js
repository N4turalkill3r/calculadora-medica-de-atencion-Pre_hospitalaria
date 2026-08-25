/**
 * Biblioteca de medicamentos
 * ---------------------------------------------------------
 * Fuente EXCLUSIVA: hoja de dosis de cuidados criticos
 * compartida por el usuario. Es independiente de los datos
 * de las calculadoras de bombas (Aminas/Sedantes) - no se
 * mezclan entre si.
 *
 * Estructura: arreglo de familias farmacologicas, cada una
 * con su lista de medicamentos y campos de dosis/preparacion.
 */
export const MEDICAMENTOS = [
  {
    "familia": "VASOPRESORES",
    "medicamentos": [
      {
        "nombre": "Efedrina",
        "presentacion": "50mg/5ml",
        "dosis_ataque": "",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "en ausencia de bradicardia materna, se prefiere la fenilefrina. Tto alivio de alergias. Debido a la constricción del músculo liso a través de la unión del receptor alfa y la dilatación de los bronquios debido al agonismo del receptor beta-2",
        "mecanismo": "Vasopresor B1 y A1 actúa como simpaticomimético directo e indirecto. Se une directamente a los receptores alfa y beta; sin embargo, su principal modo de acción se logra indirectamente mediante la inhibición de la recaptación neuronal de norepinefrina y el desplazamiento de más norepinefrina de las vesículas de almacenamiento. [13] Esta acción permite que la norepinefrina permanezca en la sinapsis por más tiempo para unirse a los receptores alfa y beta postsinápticos"
      },
      {
        "nombre": "Fenilefrina",
        "presentacion": "10 mg/ml",
        "dosis_ataque": "1) 50-100 mcg cd 1-5 min\n2) 40-80 mcg 1-5 min",
        "preparacion": "1) 10mg/100 ml SSN = 100mcg/ml\n2) 10mg/250ml = 40 mcg/ml",
        "infusion": "100-180 mcg/min\n\"Hasta mejorar TA continuar infusion con\"\n40-60 mcg/min",
        "consideraciones": "Funciona en situaciones con perdida de tono vasomotor sin deterioro simultaneo de contractibilidad cardiaca",
        "mecanismo": "Alfa puro, produce vaso constriccion incluyendo \narterias coronarias"
      },
      {
        "nombre": "Noraepinefrina",
        "presentacion": "4mg/4 ml",
        "dosis_ataque": "",
        "preparacion": "1) 8mg/50 ml Dx 5%\n2) 16mg/100 ml Dx 5%",
        "infusion": "1) 0.5-1.0 mcg/min \"CC\"\n2) 0.01-0.5 mcg/kg/min\nISSS",
        "consideraciones": "Latencia: 3 min\nDuracion de efecto: 1 min\nDosis segura: 20mcg/min",
        "mecanismo": "B1 y Alfa adrenergico no selectivo, sin efectos B2"
      },
      {
        "nombre": "Epinefrina",
        "presentacion": "1mg/ml",
        "dosis_ataque": "5-20 mcg cd 1-5 min \"CC\"\n0.01-0.75 mcg/kg/min ISSS",
        "preparacion": "1) 15 amp + 35 ml SSN 0.9%\n2) 30 amp + 70 ml SSN 0.9%",
        "infusion": "0.05 mcg/kg/min \ncd 3-5 min incrementos de 0.02 mcg/kg/min. Max 1mcg/kg\nAl superar 0.1 mcg/kg/min cd 3-5 min max 20% de dosis actual",
        "consideraciones": "Dosis bajas provocan la estimulación del receptor vascular beta = vasodilatacion. Dosis más altas constringuen los músculos lisos esqueléticos y vasculares. Infusión para el alivio de dificultad respiratoria, broncoespasmo, anafilaxia, bradicardia y shock cardiogénico.",
        "mecanismo": "alfa beta y beta2"
      },
      {
        "nombre": "Vasopresina",
        "presentacion": "1) 20 UI = 1mg\n2) 1Fr. 5ml \n= 0.86 mg",
        "dosis_ataque": "1.8 U/h (0.03 U/min)\nMax 2.4 U/h (0.04 U/Min)",
        "preparacion": "2 Amp + 48 ml SSN",
        "infusion": "Shock: 0.01-0.04 U/min \n\"ISSS\"",
        "consideraciones": "para shock distributivo refractario vasodilatorio, hemorragia gastrointestinal, diabetes insípida. Agente vasoconstrictor sin efectos inotrópicos o cronotrópicos que estimula directamente el músculo liso y en el tracto gastrointestinal lo que resulta en peristaltismo.",
        "mecanismo": "Hormona incrmenta el cAMP y permiabilidad del agua en los tubulos renales = diminucion del vol.urinario e aumento de osmolaridad. Agonista V1 de musculo liso vascular independiente de mecanismo adrenergico\nLatencia: 15 min.\nDuracion de efecto: 15 min"
      },
      {
        "nombre": "Azul de metileno",
        "presentacion": "50mg/5ml",
        "dosis_ataque": "1.5 - 2 mg/kg adm en\n 20 - 60 min.",
        "preparacion": "5-10 ml de zul de metileno en 100 o 200 ml de Agua bidestilada\n\"Ficha tecnica\"",
        "infusion": "0.5 - 1 mg/kg/h.",
        "consideraciones": "utilizado para el tratamiento de la metamoglobinemia.\nLatencia: 1-2 h",
        "mecanismo": "tratamiento de la hipotensión refractaria a los vasopresores. Inhibe el óxido nítrico y bloquea la formación de monofosfato de guanosina cíclicos (efectos que reducen la vasodilatacion)"
      }
    ]
  },
  {
    "familia": "INOTROPICOS",
    "medicamentos": [
      {
        "nombre": "Digoxina",
        "presentacion": "0.25 mg/ml",
        "dosis_ataque": "1) Carga Digitalizante TDD: \nIV: 8 - 12 mcg/kg",
        "preparacion": "\"La brecha entre el nivel terapéutico y el nivel tóxico es muy estrecha y la hipopotasemia aumenta el riesgo de toxicidad por digoxina\"",
        "infusion": "0.25 mg hasta alcanzar 1.5 mg durante 24h.",
        "consideraciones": "La mitad de la TDD durante 5 minutos, El siguiente 50% de la dosis adm. 25% y 25% intervalos de 4 - 8 h. \"En Insuficiencia cardiaca no usar dosis carga\"\n Px que consumen digoxina oral y va a utilizar IV reducir la dosis del 20 - 25 %.",
        "mecanismo": "Glucósido cardíaco y antiarrítmico. Para edema, latidos cardíacos irregulares e insuficiencia cardíaca. \nLatencia \"control de FC\": 5-60 min\nDuracion de efecto: 1-6 h"
      },
      {
        "nombre": "Dopamina",
        "presentacion": "200 mg/5ml",
        "dosis_ataque": "Dosis baja: 0.3 - 5 mcg/kg/min. Proteccion renal y hepatica.",
        "preparacion": "2Fr. + 40 ml SSN o Dx 5% \"ISSS\"",
        "infusion": "Apoyo hemodinamico: \n1-20 mcg/kg/min \"CC\"\n0.5-20 mcg/kg/min\n\"ISSS\"",
        "consideraciones": "Incrementos de 1 mcg/kg/min cd 5 - 10 min.\n Latencia: 5 min. pero efecto estable hasta los 20 min. Niños podría tardar 1h. \n- Duración del efecto: Adultos 10 min.",
        "mecanismo": "Agonista adrenergico precursor de adrenalina y noraepinefrina en el cuerpo, bradicardia sintomática que no responde a la atropina o marcapasos y síndrome de gasto cardiaco bajo. \nAgonita dopaminergico y adrenergico expecialmente B1 adrenergicos y alfa adrenergico no selectivo"
      },
      {
        "nombre": "Dobutamina",
        "presentacion": "250 mg/20 ml",
        "dosis_ataque": "0.5 - 1 mcg/kg/m Minimiza riego de arritmia",
        "preparacion": "2 Fr. + 10 ml SSN 0.9% o Dx 5% \n\"ISSS\"",
        "infusion": "Dosis en insuficiencia cardíaca \n5 - 20 mcg/kg/min. \"CC\"\nAumentos de 2.5 mcg/kg/min. \nmax. 20 mcg/kg/min. \n2-20 mcg/kg/min \"ISSS\"",
        "consideraciones": "manejo a corto plazo gasto cardiaco bajo con disfunción miocárdica inducida por sepsis\nSus efectos lo hacen buen fármaco en insuficiencia cardíaca pero limita su uso en px hipótensos. Se puede Adm. Periferico",
        "mecanismo": "Efectos alfa y beta en la vasculatura, los efectos beta altos son vasodilatación. Inotropico y cronotropico + vasodilatación. Agonista alfa no selectivo y B no selectivo\nLatencia: 1 - 10 min., Efecto max. 10 - 20 min\nDuracion: 2 min,"
      },
      {
        "nombre": "Milrrinona",
        "presentacion": "10mg/10ml",
        "dosis_ataque": "50 mcg/kg. durante 10 min. \nOpcional",
        "preparacion": "1 Amp + 40 ml SSN Dx 5%",
        "infusion": "0.375 - 0.75 mcg/kg/min.\nEn insuficiencia cardíaca Max:\n1.5 mcg/kg/min\nen insuficiencia renal hasta 20h.",
        "consideraciones": "tratamiento de insuficiencia cardíaca aguda descompensada si no responde a la dobutamina o que no toleren las arritmias producidas por la dobutamina, Shock cardiogenico y etapas avanzadas de la insuficiencia cardíaca",
        "mecanismo": "Inhibidor de la fosfodiesterasa3, efecto inotropico y baso dilatador. Inotropico + vasodilatador poco efecto cronotropico. Disminucion favorable de la presión de la arteria pulmonar, puede usarse en hipertensión pulmona.\nLatencia: 5 - 15 min. Duración: 2.3 - 2.4h"
      }
    ]
  },
  {
    "familia": "ANTIHIPERTENSIVOS",
    "medicamentos": [
      {
        "nombre": "Nitroprusiato de sodio",
        "presentacion": "50 mg liofilizado\n50 mg/ 2 ml",
        "dosis_ataque": "0.25 - 0.5 mcg/kg/min.\nInicio: de 5 a 10 mcg/min, aumentar de 5 a 10 mcg/min cada 5 minutos. Dosis máxima 300 mcg/min. ó 0.25 a 10 mcg/Kg/min \"ISSS\"",
        "preparacion": "Aforar en 250 - 1000 cc de Dx 5% \"Ficha tecnica\"\n2 frascos + SSN 0.9% 46 ml \"ISSS\"",
        "infusion": "0.25 - 3 mcg/kg/min. incrementar 0.5 - 1 mcg/kg/min. Cd 3 - 5 min. Hasta un máximo de 10 mcg/kg/min.\nInfusión max 3 - 5 mcg/kg/min evita toxicidad del cianuro. \n- 3 mcg/kg/min disminuye la TAS un 30 - 40 %",
        "consideraciones": "(Proteger de la luz solar) la descomposición de la dilución cambia el color de marrón a azul oscuro y la decoloración de azul indica descomposición completa.\n- el nitroprusiato al unirse a la hemoglobina forma cianuro y cianmetahemoglobina. ( La desintoxicación se genera por la conversión de cianuro a tiocianato y se elimina en la orina.",
        "mecanismo": "vasodilatador arterial y venoso resulta de la descomposición del óxido nitrico. En \" hipertensión aguda, insuficiencia cardíaca descompensada para disminuir la post carga, hipertensión en ACV isquémico\"\nLatencia: 2 min.\nDuracion de efecto: 1-10 min"
      },
      {
        "nombre": "Nitroglicerina",
        "presentacion": "5 mg/ml \n(10 ml)",
        "dosis_ataque": "Carga: 10 mcg/min\nAumentos de 5 - 10 mcg/min cd 3 - 5 min Máx 400 mcg/min \"CC\"\nInicio: 5 a 20 mcg/min, aumentar de 10 a 20 mcg/min cada 3 a 5 minutos. Dosis máxima 400 mcg/min. \"ISSS\"",
        "preparacion": "50 mg de NITROGLICERINA en 500 cc de D5% en AD. \"ficha tecnica\"\n1 frasco + SSN 0.9% 40 ml \"ISSS\"",
        "infusion": "5 - 10 mcg/min, dosis respuesta, I.V Max: 20mcg \"ficha tecnica\"",
        "consideraciones": "Aunque la mayoría de pacientes no toleran >200 mcg/min) que Para edema de pulmón agudo se justifica titulación rápida de hasta 100 mcg/min El PVC absorbe la nitroglicerina preparaciones en vidrio contenedores excel o contenedores PAB. \n La mayoría de pacientes no toleran >200 mcg/min",
        "mecanismo": "antianginoso y vasodilatador tratamiento o prevención de angina isquemica, insuficiencia cardíaca aguda descompensada, estravasacion de vasopresores \"lesión\" (forma radicales libres de óxido nitrico, mejor efecto vasodilatador en venas que arterias) promueve la acumulación periférica por lo que disminuye la precarga y dilata los vasos coronarios los que teóricamente aumenta la oxigenación miocárdica."
      },
      {
        "nombre": "Clevidipino",
        "presentacion": "0.5 mg/ml \n(1, 50, 100 ml)",
        "dosis_ataque": "1 - 2 mg/h\nDuplicar la dosis cada 90 sg",
        "preparacion": "Preparado de emulsion que Contiene soya, fosfolípidos de tema de huevo y glicerina. (Prestar atención a las alergias).",
        "infusion": "Una vez la PA se hacerca al objetivo los incrementos serán de 1 - 2 mg/h cd. 3 - 5 min.",
        "consideraciones": "(cambiar solución cada 12h).\nla infusión se prepara en una emulsión de aceite en agua a base de lípidos y se debe refrigerar. los frascos a temp. Ambiente son estables durante 2 meses si no se abren, pero una vez abierto solo duran 12h.",
        "mecanismo": "Bloqueador de lo canales de calcio, para tto de la hipertensión a corto plazo de pacientes que no pueden tomar medicamentos orales no reduce la precarga.\nLatencia: 2 - 4 min. \nDuración del efecto: 5 - 15 min."
      },
      {
        "nombre": "Nicardipino",
        "presentacion": "5 mg/5ml",
        "dosis_ataque": "5 mg/h, Incrementar de 2.5 mg/h cd. 15 min. máx 15 mg/h (si se busca una disminución rápida de la PA titular aumentos de 5 mg/h)\nPedia. 0,5 a 5 µg/kg/min. \"ficha tecnica\"",
        "preparacion": "Hasta concentración 0,1 mg/ml\n\"ficha tecnica\"",
        "infusion": "Una vez alcanzado la TA deseada.\n3 mg/h.\nMatenimiento pedia. 1 a 4 µg/kg/min. \"Ficha tecnica\"",
        "consideraciones": "Adm en línea central. La infusión es extremadamente irritante en venas periféricas por el pH bajo del fármaco (si no hay una vena central rotar un acceso venoso periférico de gran calibre cd 12h\nCombinaciones con fentanilo exacerva la hipotensión.",
        "mecanismo": "bloqueador de los canales de calcio directo en músculo liso vascular arterial y coronario.\nTto a corto plazo de hipertensión en pacientes que no pueden tomar medicamentos orales. Hipertensión e hipertensión en ACV isquémico agudo"
      }
    ]
  },
  {
    "familia": "SEDANTES",
    "medicamentos": [
      {
        "nombre": "Midazolam",
        "presentacion": "15 mg/3ml",
        "dosis_ataque": "Intranasal: 5 mg\nSedar: 0.5-2 mg cd 2-3 min.\nEpilepsia: 0.2 mg/kg Max 10 mg\nISSS: bolo 0.02-0.08 mg/kg\nAnest Latina: 0.04-1.3 mg/kg Ficha tecnica 0.15-0.20 mg/ kg",
        "preparacion": "100 mg/100 ml SSN \"CC\"\n10 amp. + 70 ml SSN 0.9% \"ISSS\"",
        "infusion": "1-2 mg/h con incremetos de 2 mg hasta Max. 20 mg/h\n0.04-0.2 mcg/kg/h \"ISSS\"\n0.2-1.5 mcg/kg/h \n\"anest Latina\"",
        "consideraciones": "Su bajo Ph provoca quemaduras tras Adm intranasal.\nInduccion y mantenimiento de la VM.\nAcion moderadamente prolongada",
        "mecanismo": "Union a los receptore esteroespecificos de las benzoiazepinas en la neurona sinaptica GABA y varios sitios del SNC\nDepresor gabaergico \nLatencia: 3-5 min \nAccion: 45min.\nPh ajustado: 3"
      },
      {
        "nombre": "Diazepam",
        "presentacion": "10 mg/2ml",
        "dosis_ataque": "SEM132: 10 mg IV (o IM si no hay acceso en 3 min), \n repetir cada 10-15 minutos (máximo 3 dosis / 30 mg).\nSi persiste, pasar a fenitoína.\nGel rectal: 0.5 mg/kg niños de 2-5 años.\n0.3 mg/kg niños de 6-11 años.\n0.2 mg/kg >12 años\n2.5 mg 6m-2años.\nSedacion Qx: IV 5-10 mg cd 5-15 min. Max 30 mg.",
        "preparacion": "",
        "infusion": "\"Anestesiologia\" 0.1-0.2 mg/kg",
        "consideraciones": "Tto de la anziedad, abstinenia alcoholicas, espasmo muscular, comvulciones y sedacion.\nAccion moderadamente prolongada.",
        "mecanismo": "Estimula la actividad del GABA\nLatencia: 3-5 min \nAccion: 30-40 min.\nPh: 6.4-6.9"
      },
      {
        "nombre": "Lorazepam",
        "presentacion": "4 mg/2ml",
        "dosis_ataque": "0,05-0,2 mg/Kg/ (máximo 4 mg para niños menores y 8 mg para adolescentes y adultos) \"scielo\"",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Primera eleccion en emergenciasepilepticas, nauseas y vomitos asociados a quimioterapia.\nRequiere refrigeracion, y contiene alcohol y glicol. Estable a temp. Ambiente por 30 dias.\nTto de la abstinecia alcoholica.",
        "mecanismo": "Aumenta la afinidad al GABA con efecto hipnótica, anticonvulsivante, sedante, relajante muscular y amnésica.\nLatencia: 3-5 min\nDuracion: 2-8 h"
      },
      {
        "nombre": "Propofol",
        "presentacion": "200 mg/20ml",
        "dosis_ataque": "25-50 mg \"Px Criticos CC\"\nAnestesia: 1-2.5 mg/kg",
        "preparacion": "5 Amp sin diluir (100 ml) \"ISSS\"\nMax. 2mg/ml Dx 5% \"ficha tecnica\"",
        "infusion": "5-50 mcg/kg/min Max 100 mcg/kg/min.\nIncrementos: 5 mcg/kg/min cd 5 min \"CC\"\nmantenimiento: 5 a 80 mcg/Kg/min. \"ISSS\"",
        "consideraciones": "Anestesico para induccion y sedacion, Tto de nauseas y vomitos post operatorios y para Tto de estado epileptico refractario.\nMezclar 10 mg de lidocaina x cd 100 mg de propofol para disminuir el dolor de la inyeccion\"\nControlar trigliceridos cd 3-7 dias.\nDescartar dilucion cd 12 h. el exipiente es una emulcion de grasa al 10% (base lipidica)",
        "mecanismo": "Depresor del sistema nervioso central a través de acción agonista sobre los receptores GABAA y a nivel periférico reduce la actividad glutaminergica a través de bloqueo de los receptores NMDA.\nLatencia: 30 sg\nDuracion: 3-10 min"
      },
      {
        "nombre": "Etomidato",
        "presentacion": "20 mg/10ml",
        "dosis_ataque": "0.2-0.6 mg/kg Adm en 30 sg\nPediatria >6m: 0,15-0,3 mg/kg. Max. 0.4 mg/kg",
        "preparacion": "Evitar infusion continuada o dosis repetidas",
        "infusion": "",
        "consideraciones": "Anestesico en inducccion de la anestesia y sedacion para procedimientos menores. Deprime el SNC con accion ultracorta.\n1 dosis puede bloquear el aumento de la producccion de cortisolsecundario a estrés 6-8h hasta 24 h.\nPuede provocar vomito, nauseas, mioclonias, trismus y disminuye el metabolismo cerebral",
        "mecanismo": "Actúa principalmente como agonista de los receptores de GABA en el cerebro. Al unirse a estos receptores, aumenta la inhibición neuronal, lo que produce sedación y supresión del estado de alerta. También puede disminuir la actividad de otros neurotransmisores excitatorios, como la glutamato, lo que contribuye a su efecto sedante y ansiolítico.\nAnestésico carboxilado derivado del imidazol, efecto hipnótico de comienzo muy rápido.\nLatencia: 1 min. Produce anestesia dependiendo de la dosis 4-10 min\nDuracion: 5 min"
      },
      {
        "nombre": "Ketamina",
        "presentacion": "500 mg/10 ml",
        "dosis_ataque": "Induccion: 1-4.5 mg/kg I.V o 6.5-13 mg/kg I.M\nSedacion: 0.2-0.8 mg/kg I.V o 2-4 mg/kg I.M Adm. En 60 s\nKetafol: proporcion 2:1 3:1 o 4:1.\nAnalgesia: 0.1-0.5 mg/kg IV\nIntranasal: 0.5-1 mg/kg reforzar con 0.25-0.5 mg/kg >10-15 min si no hay acceso I.V",
        "preparacion": "10 ml de la presentación habitual de 50 mg/ml en 500 ml de glucosa al 5% o salino normal.\n\"sociedad española del dolor\"",
        "infusion": "subcutánea: 0.1 mg/kg/h\n0.1-0.5 mg/kg/h I.V mantenimiento anestesico. \"sociedad española del dolor\"",
        "consideraciones": "Anestesico de induccion, mantenimiento y sedacion. Puede provocar alucinaciones visuales, auditivas, movimiento tonico clonico, efecto broncodilatador.\nAdm. En 2-3 min y sosis altas puede generar laringoespasmos.\nEl efecto sedante puede durar 45 min, a2.5 h.\nMezclar con BDZ reduce el riesgo de emergencias psiquiatricas",
        "mecanismo": "Actúa bloqueando los receptores de N-metil-D-aspartato (NMDA) en el sistema nervioso central. Al antagonizar estos receptores, la ketamina inhibe la transmisión de señales excitatorias, como la del neurotransmisor glutamato, lo que produce efectos analgésicos y anestésicos. puede modular otros sistemas neurotransmisores, como los receptores de la dopamina, serotonina y noradrenalina, lo que contribuye a sus propiedades sedantes y disociativas.\nLatencia: I.V 30 sg, I.M 3-4 min\nDuracion: 12-25 min"
      },
      {
        "nombre": "Dexmedetomidina",
        "presentacion": "200 mcg/2ml",
        "dosis_ataque": "Carga: 0.5-1 mcg/kg/h durante 10 min. \"induccion CC\"",
        "preparacion": "200 mcg (1 amp) + 48 ml SSN 0.9% \"ficha tecnica\"",
        "infusion": "Mantenimiento: 0.2-0.7 mcg/kg/h. \nMax: 2.5 mcg/kg/h o 2 mcg/kg/h \"otros autores CC\"",
        "consideraciones": "Infusiones no mayores de 24 h.\nExiste eficacia comparable con midazolam y lorazepam con seguridad hasta 5 dias. La agitacion se puede tratar con midazolam y la bradicardia con atropina. \nDestete posible con titulacion regresiva",
        "mecanismo": "Agonista selectivo de los receptores alfa 2 con propiedades analgesicas y ansioliticas\nLatencia: 5-10 min\nDuracion: La sedacion y analgecia puede alargarse de 1-2 h"
      }
    ]
  },
  {
    "familia": "ANTIPSICOTICOS",
    "medicamentos": [
      {
        "nombre": "Pentobarbital",
        "presentacion": "1 Gr/20ml\n2.5 Gr/50 ml",
        "dosis_ataque": "5-15 mg/Kg I.V \"p´epilepcias refractarias\" velocidad de Adm. <50 mg/min\nBolo de refuerzo: 5 mg/kg\nHipnotico: I.M 2-6 mg/kg; máximo 100 mg/dosis",
        "preparacion": "",
        "infusion": "0.5-5 mg/kg/h\nAumentos en el mantenimiento de 0.5-1 mg/kg/h a intervalos de 12 h\nPediatrico: 1-3 mg/kg/h Mantiene brote-suprecion epileptico 24-48 h\n\"sociedad española de ped.\"",
        "consideraciones": "Tto de epilepcias refractarias, deprime la corteza sensorial y relentiza la actividad cerebral y disminuye el consumo de oxigeno cerebral.\nDeprime la resp. + laringoespasmo.\nLas epilepcias disrruptivas se tratan con bolos. \nNo Adm en insuficiencia hepatica.\nSuspender temprano para evitar abstinencia.",
        "mecanismo": "Se une a los receptores de GABA en las sinapsis neuronales y potencia la acción inhibitoria del GABA, lo que lleva a una disminución de la excitabilidad neuronal\nBarbiturico de accion corta y anticomvulsivante"
      },
      {
        "nombre": "Fenobarbital",
        "presentacion": "200 mg/ml",
        "dosis_ataque": "Antiepileptica: 20 mg/kg Vel. 50- 100 mg/min\nRefuerzos: 5-10 mg/kg a los 10 min.\n1 mes a < 12 años: 15/20 mg/kg Max 1 Gr. \"Guide MSF\"\n12 años o >: 10 mg/kg Max 1 gr. \"Guide MSF\"",
        "preparacion": "1 Amp + 99 ml de SSN 0.9%",
        "infusion": "Mantenimiento: 1-3.5 mg/kg/24 h\nMantenimiento Ped: 4-5 mg/kg/24 h\n\"hospital universitario de chile\"",
        "consideraciones": "Barbiturico de accion prolongada. P´Tto de estados epilepticos y reacciones toxicas a anestesicos locales",
        "mecanismo": "Se une a los receptores de GABA en las sinapsis neuronales y potencia la acción inhibitoria del GABA, lo que lleva a una disminución de la excitabilidad neuronal\nLatencia: 5 min y efecto max. En 30 min"
      },
      {
        "nombre": "Haloperidol",
        "presentacion": "5 mg/ml",
        "dosis_ataque": "0.5-10 mg y duplicar dosis en 15-30 min Hasta tranquilizar al Px.\nAntiemetico: 0.5-2 mg/dia \n\"hospital universitario de chile\"",
        "preparacion": "10 amp + 40 ml SSN 0.9%",
        "infusion": "Una vez tranquilizo al Px, Adm bolo del 25% de la dosis cd 6 h \nEn Insuficiencia Renal: 10-50 ml/min no afecta la dosis.\n\"hospital universitario de chile\"",
        "consideraciones": "Antipsicotico p´Tto del delirio y la agitacion en el entorno de UCI.\nProlonga el intervalo QT a dosis altas > 35 mg/d\nDosis >40 mg/d no ofrecen ningun beneficio.\nSi el Px no responde al haloperidol pero si a BDZ probablemente este frente a \"delirium\"\nSi Adm. haloperidos I.M combinar con BDZ como lorazepam o antihistaminicos como Difenhidramina",
        "mecanismo": "Bloque los receptores dopaminergicos, postsinapticos, deprime el sistem reticular activador y retarda la liberacion de la hormona hipotalamina"
      },
      {
        "nombre": "Olanzapina",
        "presentacion": "Comprimidos 2.5 y 5 mg",
        "dosis_ataque": "V.O: 5-10 mg cd 2h si es necesario una 3ra dosis Adm. 4h despues de la 2da dosis.\nMax 30 mg/24h",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Antipsicotico atipico para delirio y agitacion intensa. Sindrome de touret y puede producir sintomas extrapiramidales",
        "mecanismo": "Antagoniza los receptores de dopamina y serotonina"
      },
      {
        "nombre": "Quetiapina",
        "presentacion": "Comprimidos\n25, 100, 200 mg",
        "dosis_ataque": "V.O 25-50 mg 2-3 veces al dia ajustar hasta un Max de 400 mg/24h",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Antipsicoticoo atipico para el delirium confusion e insomnio. \nMedicamento muy efectivo para el Delirium en UCI",
        "mecanismo": "bloquea selectivamente los receptores de dopamina D2 en el cerebro, bloquea los receptores de serotonina 5-HT2A en el cerebro y puede tener afinidad por otros receptores, como los receptores adrenérgicos alfa-1 y histaminérgicos H1."
      }
    ]
  },
  {
    "familia": "ANALGESICOS",
    "medicamentos": [
      {
        "nombre": "Fentanyl",
        "presentacion": "100 mcg/2ml",
        "dosis_ataque": "50-100 mcg Adm durante 1-3 min. \nCarga: 0.35 a 1.5 mcg/Kg \"ISSS\"\nInduccion: 1-4 mcg/Kg \"Guias de anestesia\"",
        "preparacion": "10 ampollas + SSN 0.9% 80 ml",
        "infusion": "50-100 mcg/h Max 200 mcg/h\n0.7-10 mcg/kg/h \"ISSS\"",
        "consideraciones": "50-100 veces mas potente que la morfina\nPuede provocar torax leñoso a dosis > 150 mcg bolo rapido\nVida media Sensible al contexto",
        "mecanismo": "Analgésico opióide. Unión a los receptores esteroespecificados a muchos sitios en el sistema nervioso central, altera la recepción del dolor e inhibe las vías ascendentes del dolor.\nLatencia: 1-3 min\nDuracion: 30-40 min"
      },
      {
        "nombre": "Sufentanilo",
        "presentacion": "250 mcg/5ml",
        "dosis_ataque": "Dosis >8 mcg/kg se considera induccion\n10-25 mcg/kg \"CC\"\ninduccion: 1-10 Mcg/kg \"Guias de anestesia\"\n0.25-2 mcg/kg \"Aventho\"",
        "preparacion": "",
        "infusion": "1-2 mcg/kg/h Max 8 mcg/kg/h \"CC\"\n0.1-1 mcg/kg/h \"Aventho\"\nEpidural: 10 mcg/h \"Rev. Mex de anestesiologia\"",
        "consideraciones": "10 veces mas potente que el fentanil.\nVida media corta ideal para el entorno quirurgico\nContraindicado en niños <2 años",
        "mecanismo": "Se une a los receptores opioides mu en el cerebro y la médula espinal, Disminuye la liberación de neurotransmisores excitatorios, como la sustancia P, glutamato y noradrenalina, en las vías del dolor y actúa en áreas cerebrales involucradas en la percepción y el procesamiento del dolor, como la corteza somatosensorial y el sistema límbico. Modula la respuesta emocional y afectiva asociada al dolor\nLatencia: 3 min. optima para la laringoscopia"
      },
      {
        "nombre": "Morfina",
        "presentacion": "10 mg/ml",
        "dosis_ataque": "5-10 mg durante 3-5 min. Con refuerzos de 2-5 mg según necesidad.",
        "preparacion": "10 amp + 90 ml SSN 0.9% \"HES\"",
        "infusion": "1-10 mg/h Max. 20 mg/h\n0.8-10 mg/h \"HES\"\n10-50 mcg/kg/h \"Aventho\"",
        "consideraciones": "Adm. Bolos durante 3-5 min disminuye los efectos secundarios.\nPuede presentar enrrogecimiento y prurito que podria confundir con alergia pero se debe a la liberacion de histamina. (si hay problema con la liberacion de histamina usar fentanilo)\nUn antihistaminico mejora el Rash Difenhidramina hasta un 40% y dosis bajas de nalbufina hasta 80% de los pacientes",
        "mecanismo": "Agonista de los receptores opiodes\nLatencia: 4-5 min\nDuracion: 1.30 h"
      },
      {
        "nombre": "Hidromorfona",
        "presentacion": "2mg/ml",
        "dosis_ataque": "I.V 0.4-0.8 mg Adm en 3-5 min cd 2-6 h",
        "preparacion": "",
        "infusion": "0.5 mg/h aumentos cd hora de 0.3 mg/h\nPerfusion: 0.5-1.5 mg/h Max. 2 mg/h",
        "consideraciones": "Analgesico opiode de moderado a intenso, tto de dolor refractario a morfina o a fentanilo o alergia a estos.\n7mg de morfina equibale a 1 de hidromorfona",
        "mecanismo": "alivia el dolor al actuar sobre los receptores opioides y modular la transmisión y percepción del dolor en el sistema nervioso central."
      },
      {
        "nombre": "Nabufina",
        "presentacion": "10 mg/ 1 ml",
        "dosis_ataque": "I.V 10 mg cd 3-6 h Refuerzo: 2.5- 5 mg de ser necesario",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Angonista-antagonista. P´tto de prurito por opiodes",
        "mecanismo": "alivia el dolor al activar los receptores opioides mu y bloquear parcialmente los receptores opioides kappa en el sistema nervioso central, reduciendo así la transmisión y percepción del dolor"
      },
      {
        "nombre": "Paracetamol",
        "presentacion": "Comprimidos\n300, 500, 1000mg\nFr. 1 Gr/100 ml o 500 mg/50ml",
        "dosis_ataque": "V.O 325-650 mg cd 4-6 h \"CC\"\nIV 10 mg/ml: RN=0.75ml/kg\ncd 6 h Max 30mg/kg/24h\n>1 mes= 10 mg/kg cd 6h Max30 mg/kg/24h\n>10 kg= 10 mg/kg cd/6h Max 60 mg/kg/24h\n>50kg 1 Gr cd 6h Max 4 Gr/24h \"Guide MSF\"",
        "preparacion": "Solucion pre-preparada",
        "infusion": "Dosis en perfusion durante 15 min",
        "consideraciones": "Analgesico antipiretico, Se puede titular y adm. En sonda de alimentacion\nDosis oral unica max. 1 Gr.\nDosis toxica: 4 gr/24 h\nPx con enfermedad hepatica o con ingesta de alcohol no superar 2 gr/24 h",
        "mecanismo": "Se cree que inhibe la actividad de la enzima ciclooxigenasa (COX), principalmente en el cerebro, esto reduce la produccion de prostaglandinas. Puede tener efectos sobre los receptores del dolor en el sistema nervioso central Desenc¿sibilizando las neuronas que transmiten el dolor. Se han sugerido la interacción con el sistema endocanabinoide y la modulación de la vía del óxido nítrico, pero estos mecanismos aún no están completamente dilucidados."
      },
      {
        "nombre": "Ketorolaco",
        "presentacion": "30 mg/ml",
        "dosis_ataque": "I.V 30 mg cd 6h\nMax: 120 mg/24h En Px renal >65 a = 15 mg cd 6h\nPed= 0.75 mg/kg cd 6 h \"ficha tecnica\"",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "AINE para el Tto del dolor de leve a moderado, (La respuesta natural al daño de un tegido es la inflamacion como mecanismo de defenza gracias a las prostaglandinas que intervienen en fiebre y actividad plaquetaria.\nNo utilizar >5 dias, bloquea la funcion plaquetaria y aumenta el riesgo de hemorragia gastrointestinal.\nNo usar en trabajo de parto.\nDosis Max diaria: 40 mg",
        "mecanismo": "Las prostaglandina las crean las celulas ciclooxigenasa COX El ketorolaco bloque la actividad del COX"
      },
      {
        "nombre": "Tramadol",
        "presentacion": "100 mg/2ml",
        "dosis_ataque": "1.5- 2 mg/Kg \"Aventho\"",
        "preparacion": "",
        "infusion": "1-1mcg/kg/h \"Aventho\"",
        "consideraciones": "Debido a su fuerte efecto serotoninergico, evitar en Px en uso de inhibidores de serotonina",
        "mecanismo": "se une a los receptores opioides en el sistema nervioso central, lo que ayuda a bloquear la transmisión de las señales de dolor y reduce la percepción del dolor e inhibe la recaptación de los neurotransmisores serotonina y noradrenalina en el cerebro"
      },
      {
        "nombre": "Droperidol",
        "presentacion": "5 mg/2ml",
        "dosis_ataque": "Nauseas y vomitos: -0.625-1.25 mg cd 6h Adm lento de 2-5 min. \n10-20 mg/kg \"anestesia\"",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Tto de nauseas en UCI\nProlonga el QT, y lo contraindica un QT > 450 msg mujeres y 440 msg hombres.\nLa mayoria de eventos con Qt ocurrieron con dosis ≥ 2.5 mg que se usan como premedicacion para sedacion, agitacio e induccion",
        "mecanismo": "Bloqueador de la dopamina\nLatencia: 3-10 min.\nDuracion: 1:30 h."
      },
      {
        "nombre": "Remifenanil",
        "presentacion": "5 Mg liofilizado",
        "dosis_ataque": "",
        "preparacion": "Estándar: 1 frasco + Dw 5% 40 ml \"ISSS\"",
        "infusion": "0.01 a 0.25 mcg/Kg/min ó 0.6 a 15 mcg/Kg/hora \"ISSS\"",
        "consideraciones": "",
        "mecanismo": "Analgésico opióide. Unión a los receptores esteroespecificados a muchos sitios en el sistema nervioso central, altera la recepción del dolor e inhibe las vías ascendentes del dolor."
      }
    ]
  },
  {
    "familia": "ANTIEPILEPTICOS",
    "medicamentos": [
      {
        "nombre": "Levetiracetam",
        "presentacion": "",
        "dosis_ataque": "I:V 1000-3000 mg a una velocidad de 2-5 mg/kg/ min.\nPediatrico: 20-60 mg/kg",
        "preparacion": "",
        "infusion": "Profilaxis convulsiones: 25-30 mg/kg I.V cd 12h \nPediatria: 12-25 mg/kg cd 12 h",
        "consideraciones": "Anticomvulsivante se puede considerar en epilepcias despues de un Tto con BDZ de corta duracion.\nSe puede utilizar fenobarbital, fenitoina, valproato de sodio.\nSe puede utilizar pata preenir convulsion post lesion cerebral",
        "mecanismo": ""
      },
      {
        "nombre": "Fenitoina",
        "presentacion": "250 mg/5ml",
        "dosis_ataque": "SEM132: 15-20 mg/kg (Impregnación) \ncontinuar con preparacion en bomba.\nI.V 20 mg/kg con velocidad max. 50 mg/ml/min o 1 mg/kg/min.",
        "preparacion": "",
        "infusion": "SEM132: 1 g (4 ampollas) en 250 ml de SSN 0.9%, pasar en 20 minutos (indicado si persiste la crisis tras 3 dosis de diazepam).\nReforzar: 5-10 mg/kg 10 min. Despues de la dosis de la dosis de carga",
        "consideraciones": "Anticonvulsivante para tratamiento despues de las benzodiazepinas, Tto de intoxicaciones por digoxina.\nPuede causar arritmias cardiacas FV y anomalias de conduccion AV.\nSolo es compatible con SSN de lo contrario se precipita.y si se extravasa se puede producir el sindrome de guante morado. No Adm I.M o en venas de calibre delgado.",
        "mecanismo": ""
      },
      {
        "nombre": "Fosfenitoina",
        "presentacion": "750 mg PE / 10 mL (equivalente a 50 mg PE por cada mL)",
        "dosis_ataque": "20 mg/kg a Velocidad de 150 mg/min.\n2da dosis Adm 5mg/kg 10 min despues de la carga inicial.",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Precursor de la fenitoina para el tto de estados epilepticos. \nCompatible con ssn, Dx 5%, SHt.\nSE puede Adm I.M hasta un Vol. De 20ml",
        "mecanismo": ""
      },
      {
        "nombre": "Fenobarbital",
        "presentacion": "",
        "dosis_ataque": "Antiepileptica: 20 mg/kg a velocidad de 50-100 mg/min.\nRefuerzo: 5-10 min 10 min despues de carga inicial",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Tto de estados epilepticos y reacciones toxicas de anestesicos locales",
        "mecanismo": "Barbiturico de accion prolongada\nLatencia: 5 min y Efecto max. 30 min."
      },
      {
        "nombre": "Acido valproico",
        "presentacion": "",
        "dosis_ataque": "20-40 mg/kg durante 5 min.\nRefuerzo: 20 mg 10 min despues de la dosis de carga.\nAdm a velocidad de 3-6 mg/kg/min.",
        "preparacion": "",
        "infusion": "Infusion: 1-4 mg/kg/h durante 24h",
        "consideraciones": "Antiepileptico para Tto de epilepcias refractaria a BDZ.\nPuede prolongar los tiempos de sangrado.",
        "mecanismo": ""
      }
    ]
  },
  {
    "familia": "BLOQUEADOR NEUROMUSCULAR",
    "medicamentos": [
      {
        "nombre": "Succinilcolina",
        "presentacion": "400 mg/2ml \nFr. 500 mg liofilizado",
        "dosis_ataque": "1-1.5 mg/kg\n1-2 mg/kg \"Anestesia\"",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Tiende a aumentar los niveles sericos de K+ \nEvitar en lesiones por aplastamientoy lesiones de la medula espinal donde ya puede haber K+ aumentado.\n↑ PIC, ↑ P intragastrica, transitoriamente.\nLa duracion del efecto aumenta cuando se a adm. Previo un inhibidor de la acetilcolinesterasa",
        "mecanismo": "Agonista de los receptores nicotinicos que imitan la actividad de la acetil-colina, Exibe la actividad muscarinica cardiaca que da bradicardia y actividad de los receptores nicotinicos.\nLatencia: 30-45 sg \nDuracion: 4-6 min"
      },
      {
        "nombre": "Pancuronio",
        "presentacion": "4 mg/2ml",
        "dosis_ataque": "0.06-0.1 mg/kg",
        "preparacion": "",
        "infusion": "0.8-1.7 mcg/kg/min \n0.048-0.102 mg/kg/h \n(Adm bolo intermitente de 0.1 mg/kg/min)",
        "consideraciones": "RNMND. Necesita refrigeracion pero es estable a temp. Ambiente por 6 meses.\nSu vida media de eliminacion se duplica en Px con enfermedad renal o hepatica.",
        "mecanismo": "Antagonista de los receptores de Acetilcolina postsinaptica.\nLatencia: 3-5 min \nDuracion: 22 min"
      },
      {
        "nombre": "Vecuronio",
        "presentacion": "10 mg liofilizado",
        "dosis_ataque": "Intubacion: 0.08-0.1 mg/kg",
        "preparacion": "",
        "infusion": "0.8-1.7 mcg/kg/min\n0.048-0.102 mg/kg/h\nMantenimiento: 0.8-1.2 mcg/kg/min o 0.048-0.72 mg/kg/h",
        "consideraciones": "BNMND\nMonitorear paralisis 1-2 h, paralisis cmpleta: 20-40 min.\nLiofilizado debe guardarse a temp. Ambiente.",
        "mecanismo": "Latencia: 2.5-3 min \nDuracion: 45-65 min"
      },
      {
        "nombre": "Rocuronio",
        "presentacion": "50 mg/5ml",
        "dosis_ataque": "0.6-1.2 mg/kg \ndosis de SIR: 1 mg/kg\nMantenimiento: 0.5 mg/kg",
        "preparacion": "",
        "infusion": "8-12 mcg/kg/min \n0.48-0.72 mg/kg/h",
        "consideraciones": "RNMND. Tiene el inicio mas rapido de los no despolarizantes.\nNecesita refrigeracion pero permanece estable a T° ambiente por 60 dias.",
        "mecanismo": "Latencia: 60-90 sg \nDuracion: 45 min"
      },
      {
        "nombre": "Atracurio",
        "presentacion": "25 mg/2.5ml",
        "dosis_ataque": "Intubacion: 0.4-0.5 mg/kg",
        "preparacion": "",
        "infusion": "Mantenimiento: \n4-20 mcg/kg/min\n0.24-1.2 mg/kg/h",
        "consideraciones": "RNMND \nMonitorizacion neuromuscular de 1-2 h.\nNecesita refrigeracion.",
        "mecanismo": "Latencia: 2-3 min.\nDuracion: 20-35 min"
      },
      {
        "nombre": "Cisatracurio",
        "presentacion": "5 mg/2.5ml",
        "dosis_ataque": "Intubacion: 0.15-0.2 mg/kg\n0.10 mg/ Kg a 0.20 mg/ Kg. \"ISSS\"",
        "preparacion": "No se diluye 20 Amp sin diluir en perfusora 50 ml. \"ISSS\"",
        "infusion": "Mantenimiendo: \n3 mcg/kg/min.\n0.5-10 mcg/kg/min o 0.03-0.6 mg/kg/h. \nInfusión: 1 a 3 mcg/Kg/min. \"ISSS\"",
        "consideraciones": "RNMND\nNecesita refrigeracion pero es estable 21 dias a temperatura ambiente.",
        "mecanismo": "Bloqueador motor de los receptores colinérgicos de la unión neuromuscular. Agentes no despolarizantes que bloquean la acción de la Acetilcolina.\nLatencia: 1.5-2 min.\nDuracion: 35-45 min"
      }
    ]
  },
  {
    "familia": "ANTAGONISTAS DE LA HISTAMINA E INHIBIDORES DE BOMBA",
    "medicamentos": [
      {
        "nombre": "Famotidina",
        "presentacion": "",
        "dosis_ataque": "I.V 20 mg cd/12 h",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "A diferencia de la decimetadina no hay efectos hemodinamicos ni altrera el metabolismo hepatico.\nA diferencia de la ranitidina no hay efectos adversos en la produccion de plaquetas",
        "mecanismo": "Bloqueador H2"
      },
      {
        "nombre": "Cimetidina",
        "presentacion": "",
        "dosis_ataque": "I.V 300 mg cd 6-8 h Infundido durante 15-30 min",
        "preparacion": "",
        "infusion": "Infusiones >3-7.5 mg/h podria generar confucion hipotencion y trombocitopenia",
        "consideraciones": "Para px que no pueden tomas el medicamento oral o enteral.",
        "mecanismo": "Bloqueador H2"
      },
      {
        "nombre": "Ranitidina",
        "presentacion": "",
        "dosis_ataque": "Bolo intermitente: I.V 50 mgcd 6-8 h Cuando los Px no toleran alimentos.\nV.O 150 mg cd12h",
        "preparacion": "",
        "infusion": "<10 mg/min",
        "consideraciones": "LA adm. Rapida I.V genera bradicardia",
        "mecanismo": "Bloqueador H2"
      },
      {
        "nombre": "Esomeprazol",
        "presentacion": "",
        "dosis_ataque": "I.V 20-40 mg cd/24 h",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "P´profilaxias de ulceras por estrés.\nPuede generar cefaleas flatulencias, dolor abdominal, Diarrea y nauseas",
        "mecanismo": "Inhibidor de la bomba de protones IBP"
      },
      {
        "nombre": "Omeprazol",
        "presentacion": "40 mg \"1 frasco con diluyente en 10 ml\"",
        "dosis_ataque": "10 mg/h",
        "preparacion": "2 ampollas + SSN 0.9% 80 ml \"ISSS\"",
        "infusion": "",
        "consideraciones": "",
        "mecanismo": "Inhibición de la bomba de protones. Inhibe la bomba de las células parietales H+/K+/ ATP bomba, suprimiendo la secreción de ácido gástrico."
      },
      {
        "nombre": "Pantoprazol",
        "presentacion": "",
        "dosis_ataque": "I.V 80 mg",
        "preparacion": "",
        "infusion": "Infusion continua: 8 mg/h durante 72 h",
        "consideraciones": "P´Prevenir hemorragias en Px con ulcerar pepticas\nPuede generar cefale y sintomasgrarointestinales.",
        "mecanismo": "Inhibidor de la bomba de protones IBP"
      }
    ]
  },
  {
    "familia": "ANTIEMETICOS",
    "medicamentos": [
      {
        "nombre": "Prometazina",
        "presentacion": "",
        "dosis_ataque": "I.V o I.M 1.5-25 mg y se redice a la mitan en Px adulto.",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Siempre se debe diluir.",
        "mecanismo": "Fenotiazina inhibidor de la dopamina"
      },
      {
        "nombre": "Proclorperacina",
        "presentacion": "",
        "dosis_ataque": "I.M o I.V 2.5-10 cd 3-4 h",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Contraindicado en enf. De la medula osea, hepatica o cardio-vascular grave.\nPuede provocar sindrome de tipo parkinsoneano y efecto extrapiramidal.\nPuede provocar convulsiones, Adm. Lento y diluido, precaucion con adultos mayores.",
        "mecanismo": "Fenotiazina inhibidor de la dopamina"
      },
      {
        "nombre": "Metoclopramida",
        "presentacion": "10 mg/2ml",
        "dosis_ataque": "I.M o I.V 5-10 mg p´control de nauseas y vomitos en quimio o la Adm de antidotos orales.\nI.V: 1-2 mg/kg",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Provoca; somnolencia mareos acatisia y reacciones distonicas.\nAdm. Rapida puede provocar disforia que confunde al provedor (incomodidad o disconfort).",
        "mecanismo": "Inhibidor de la dopamina en D2, ↑ la motilidad intestinal por medio de mejorar los efectos de la acetilcolina sobre los receptores gastro intestinales superiores.\nLatencia: 1-3 min.\nDuracion: 1-2 h."
      },
      {
        "nombre": "Ondasetron",
        "presentacion": "",
        "dosis_ataque": "I.M, I.V, V.O 4 mg.\nTto nauseas post quimioterapia: 8 mg",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Pocos efectos adbersos. \nPuede provocar como todos los 5-HT3; dolor de cabeza, fatiga, malestar general.\nTto de NVPO. \nLos comprimidos se desintegran facilmente y se toman con poca agua o saliva.\nAdm lento no <30 sg preferiblemente 2-5 min.",
        "mecanismo": "Antagonista selectivo de los receptores 5-HT3, Actua bloqueando selectivamente la serotonina. \" los nervios vagales perifericos como el centro quimi rreceptor\""
      },
      {
        "nombre": "Ocreotido",
        "presentacion": "0.1 mg/ 1 ml)",
        "dosis_ataque": "Carga I.V: 25-100mcg adm en 3 min.\nHabitual: 50 mcg.\nBolus: 25 a 100 mcg EV \"ISSS\"",
        "preparacion": "5 ampollas + SSN 0.9% 45 ml. \"ISSS\"",
        "infusion": "I.V 25-50mcg/h x´2-5 dias. Si no controla el sangrado repetir bolo despues de 1 h.\nInfusión: 25 a 50 mcg/hora por 2 a 5 dias. \"ISSS\"",
        "consideraciones": "\"sandostatina\" analogo de la somatostatina \"cadena peptidica natural que disminuye el liquido intestinal\"\nDisminuye la motilidad intestinal. \"se usa de forma no autorizada en UTI para Tto de sangrado intestinal\"\nEfetos 2rios: depende de la dosis; dolor toracico, prurito y malestar gastrointestinal.\nSC o I.M p´tratar el sindrome de dupping asociado a cirugia de derivacion gastrica o esofagectomia, acromegalia y algunos tumores.\nTto de sobredosis con hipoglucemiantes de sulfoniureas orales y de control de D Tipo II",
        "mecanismo": "Analogo de la somatostatina pero de duracion mas larga."
      }
    ]
  },
  {
    "familia": "MEDICAMENTOS PULMONARES",
    "medicamentos": [
      {
        "nombre": "Epoprostenol",
        "presentacion": "",
        "dosis_ataque": "I.V 2 ng/kg/min con incrementos de 1-2 ng/kg/min cd 10-15 min\nHabitual: 25-40 ng/kg/min hasta 195 ng/kg/min\nNebulizacion: 0.5 mcg /kg/min c´incrementos de 0.01 mcg/kg/min Max. 0.2 mcg/kg/min.",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Vasodilatador, prostaciclina y prostaglandina e inhibidor de la agregacion plaquetaria para tto de la HTA pulmonar.\nEficas la Adm inhalada vs oxido nitrico inhalado en adulto.\nDosis max. Según efectos 2rios no especificada.\nSi se adm en el circuito modificar flujo y cambiar filtro cd 2 h.\ninterrupcion brusca provoca hipoxia y rebote de HTA. la perdida de acceso I.V o fallo del sistema de neb. debe considerarse una urgencia",
        "mecanismo": "Vida media: 6 min"
      },
      {
        "nombre": "Alprotadil",
        "presentacion": "",
        "dosis_ataque": "RN Infusion inicial: 0.05 mcg/kg/min en un cateter de gran calibre o cateter humbilicao colocado en la apertura bucal.\nRango: 0.05-0.2 mcg/kg/min Max 0.4 mch/kg/min",
        "preparacion": "",
        "infusion": "RN Mantenimiento: 0.1 mcg/kg/min Hasta respuesta terapeutica deseada. ↑ de Ph o PO2despues de 30 min. Y en este punto reducir dosis hasta efectividad minima aveces es el 50 %",
        "consideraciones": "Prostaglandina y vasodilatador ayuda a dilatar los conductos arteriosos en RN con cardiopatia congenito dependiente del del conducto hasta realizar la cirugia.\nTto de px transplantados de corazon para facilitar la desconeccion de circulacion extracoporea en HTA pulmonar grave\nEfectos 2rios en niños <2kg comun; apnea en las primeras 2 h, fiebre, sofoco, hipotension.\nSi hay apnea suspender y reiniciar con precaucion",
        "mecanismo": ""
      },
      {
        "nombre": "Epinefrina \nen aerosol",
        "presentacion": "",
        "dosis_ataque": "Dosis de epinefrina racemica 2.5 %: 0.5 ml +3 ml de SSN 0.9% cd 15 min. Equivale a 11.5 mg de epinefrina.",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Eficiente en edema y crup post extubacion.\nSE recomienda refrigerar aunque es estable a T° ambiente.\n0.5 ml dr racepinefrina 2.5% = 5 ml de epinefrina 1:1000",
        "mecanismo": "Agonista alfa y beta y a nivel respiratorio produce constriccion de la mucosa y disminuye el edema sub glotico, relaja el musculo lico bronquial"
      },
      {
        "nombre": "Salbutamol",
        "presentacion": "Solución para nebulizar (Gotas): 5 mg/ml (frasco de 10 ml o 20 ml)  \nMDI (Inhalador en aerosol): 100 mcg/dosis (200 dosis)",
        "dosis_ataque": "Nebulización (Adultos): 2.5 a 5 mg (0.5 a 1 ml de la solución al 0.5%) diluidos en solución salina hasta completar 3-4 ml, c/20 min por 3 ocasiones si es necesario.\nNebulización (Pediátrica): 0.15 mg/kg/dosis (mínimo 0.5 mg, máximo 2.5 mg) diluidos en solución salina.\nMDI (Crisis aguda): 4 a 8 puffs (con cámara espaciadora), repitiendo cada 20 minutos según respuesta clínica.\nSEM132: Síntomas leves: de 4 a 6 inhalaciones (con intervalo de un minuto entre cada inhalación) cada 20 minutos, hasta un máximo de 3 ciclos en una hora. \nSíntomas moderados y graves: de 6 a 10 inhalaciones (con intervalo de un minuto entre cada inhalación) cada 20 minutos, hasta un máximo de 3 ciclos en una hora.",
        "preparacion": "Inhalador en aerosol (MDI) acoplado a espaciador de volumen. \nGotas para nebulizar: Se diluyen en solución salina isotónica (Cloruro de Sodio al 0.9%) hasta completar un volumen total de 3 a 4 ml para asegurar una adecuada nebulización en equipo estándar.\nMDI: No requiere preparación previa, agitar enérgicamente antes de cada uso y acoplar obligatoriamente a cámara espaciadora.",
        "infusion": "",
        "consideraciones": "SEM132: En síntomas moderados y graves, agregar corticosteroides IV (prednisona) 1mg/kg de peso, máximo de 40mg a 50mg; o dexametasona a 9 mg al día. Si está disponible, agregar bromuro de ipratropio dos inhalaciones cada 4 a 6 horas y referir a un hospital.",
        "mecanismo": "Agonista selectivo de los receptores beta-2 adrenérgicos del músculo liso bronquial. Produce broncodilatación rápida mediante la relajación del músculo liso de las vías aéreas, desde la tráquea hasta los bronquiolos terminales, e inhibe la liberación de mediadores espasmódicos e inflamatorios de los mastocitos."
      }
    ]
  },
  {
    "familia": "ANTIARRITMICOS",
    "medicamentos": [
      {
        "nombre": "Lidocaina",
        "presentacion": "2% 20 mg/ml\n1% 10 mg/ml",
        "dosis_ataque": "I.V 1-1.5 mg/kg y repetis 0.5-0.75 mg/kg.\nDosis Max: 3 mg/kg",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Mayor impacto en celulas ventriculare con potenciales de accion mas largos que en celulas auriculares con potencial de accion mas cortos.\nRecomendado para arritmias ventriculares pero la AHAA a a dado mayor enfasis en amiodarona.",
        "mecanismo": "Efecto max. 5min\nDuracion: variable."
      },
      {
        "nombre": "Labetalol",
        "presentacion": "",
        "dosis_ataque": "I.V 0.25 mg/kg con incrementos de 40-80 mg cd una hasta una dosis Max. 300 mg",
        "preparacion": "",
        "infusion": "2 mg/min hasta una dosis max de 300 mg",
        "consideraciones": "Tto de HTA cronica o emergente, contraindicado en el embarazo.\nBuena opcion en preeclamcia de moderada a grave.\nContraindicado en bloqueos cardiaco superior o primer grado o sindrome de seno enfermo.\nContraindicado en Insuficiencia cardiaca y shock cardiogenico.",
        "mecanismo": "Bloqueador alfa y beta.\nLatencia: 5 min \nDuracion: 4 h"
      },
      {
        "nombre": "Metoprolol",
        "presentacion": "",
        "dosis_ataque": "I.V 5 mg cd 2-5 min durante 3 dosis. Despues titular hasta una FC de 60-90 y TA segura",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Disminuye la automicidad del tejido cardiaco, lo que ↓ el gasto cardiacoy la TA sistemica\nContraindicado enICC con fraccion de eyeccion <45% bradicardia o shock crdiogenico",
        "mecanismo": "Bloqueador B1 selectivos"
      },
      {
        "nombre": "Esmolol",
        "presentacion": "",
        "dosis_ataque": "50 mcg/kg/min incrementos de 50 mcg/kg/min cd 4 min Max. 200 mcg/ kg/min\nBolo: 1 mg/kg adm en 1 min Para reduccion gradual intercalar con 0.5 mg/kg en 1 min.",
        "preparacion": "",
        "infusion": "1/3 de Px con HTA necesitan dosis de 250-300 mcg/kg/min.\nMantenimiento: 50 mcg/kg/min",
        "consideraciones": "Tto de la hipertension o taquicardia, con accion rapida y vida media muy corta.\nDosis >200 mcg/kg/min se observan effectos minimos en el control de la velocidad.\nSe puede Adm en via periferica pero se recomienda una via central por riesgo de extravasacion.\npuede producir hipotension broncoespasmo insuficiencia cardiaca y mareos",
        "mecanismo": "Antihipertensivo y bloqueador selectivo B1 y antiarritmico Clase II\nLatencia: 2-10 min de iniciada la infusion, \"un bolo de carga acorta la latencia\"\nDuracion: 10-30 min despues de suspender \"Aclaramiento sensible al contexto\""
      },
      {
        "nombre": "Sotalol",
        "presentacion": "",
        "dosis_ataque": "Carga 1.5 mg/kg",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Es indicado en ritmos venticulares sostenidos documentados como la TV que se consideran potencialmente mortales asi como para mantener el ritmo sinusal normal en px con FA o aleteo auricular sintomatico.\nPuede provocar TV con morfologia de torsada de points por alargamiento del QT. por ser caro y el riesgo no se incluye en las guias",
        "mecanismo": "Beta bloqueante no selectivo y antiarritmico clase II y III\nLatencia: 5-10 min Despues de iniciada la infusion."
      },
      {
        "nombre": "Amiodorona",
        "presentacion": "150 mg/ 3 ml)",
        "dosis_ataque": "Dependiente de guias especificas.\n150 mg en Dw 5% 100 ml a pasar EV en 10 min \"ISSS\"",
        "preparacion": "6 ampollas + Dw 5% 482 ml o SSN 0.9%",
        "infusion": "Posterior a la carga inffusion 1 mg/ min x 6 horas (360 mg), luego\n0.5 mg/min x 18 horas (540 mg) \"ISSS\"",
        "consideraciones": "esta clase son tanto antiarritmicos como proarritmicos.\nPuede precipitar TV por torsada de pointes, bloqueo AV y bradicardia",
        "mecanismo": "Agente anti arrítmico clase III que inhibe la estimulación adrenérgica (bloquea propiedades β y α); afecta los canales de sodio, potasio y calcio, prolonga el potencial de acción y el periodo refractario en el tejido miocárdico, disminuye la conducción AV y del Nodo Sinusal.\nAntiarritmico clase III mas utilizado"
      }
    ]
  },
  {
    "familia": "ANTICOAGULANTES Y TROMBOLITICOS",
    "medicamentos": [
      {
        "nombre": "Heparina",
        "presentacion": "25,000 U/ 5,000 ml",
        "dosis_ataque": "Dosis coadyubante de fibrinolitico en IAMCEST: 60 UI/Kg Max 400 UI + Infusion: 12 UI/kg/h Max 1000 UI/h \nSello con heparina: 5 UI si no se utilizara la linea <8h \"Intramed\"\nTVP Bolus: 80 U/Kg\nInfusión: 18 U/Kg/hora\nSCA. Bolus: 60 a 70 U/Kg\nInfusión: 12 U/Kg/hora \"ISSS\"",
        "preparacion": "Heparina sódica 2 ml + SSN 0.9% 98 ml. \"ISSS\"",
        "infusion": "Dosis en base a tiempo de tromboplastina parcial activada = Tpa extrae muestra a intervalos 2 y 6 h y ajustar un objetivo de 1.5-2 veces el limite superior de control \"50-70 sg\"",
        "consideraciones": "anticoagulante para SCA, tromboembolismo venoso.\nSe puede Adm subcutaneo e instilar en un CVC o de dialisis para mantener permehabilidad.\nPuede prevenir el crecimiento de un trombo formado pero no disminuir su tamaño.\nEl sangrado es una complicacion importante en transporte \"se puede controlar con presion directa si es profuso detener infusion\"",
        "mecanismo": "Acelera el efecto inhibitorio de la antitrombina III sobre los factores II (trombina), IXa y Xa; además, inhibe la activación inducida por la trombina de los factores V y VIII\nInactiva la trombina y varios factres de coagulacion y la plasmina esto evita la comversion de fibrinogeno a fibrina.\nLatencia: Inmediata.\nDuracion: 20 min."
      },
      {
        "nombre": "Alteplasa",
        "presentacion": "50 mg \"Frasco con reconstituyente\"",
        "dosis_ataque": "Dosis totales: \n1. Max. 90 mg en ACV isquemico.\n2. Max 100 mg IAM o EP\n150 mg o + se associa con mayor riesgo de hemorragia intracraneal en comparacion con 100 mg. \"CC\"",
        "preparacion": "2 frascos + SSN 0.9% 250 ml. \"ISSS\"",
        "infusion": "IAMST (<67 Kg): Bolus: 15 mg/Kg infundido en 1 a 2 min.\nInfusión: 0.75 mg/Kg en 30 min., 0.5 mg/Kg en 60 min.\nIAMST (>67 Kg): Bolus 15 mg/Kg infundido en 1 a 2 min.\nInfusión: 50 mg en 30 min., 35 mg en 60 min.\nTEP: Infusión de 100 mg en 2 horas seguidas\nStroke: 0.9 mg/Kg (Dosis máxima 90 mg) 10% bolus en 1 min, 90% infusión en 60 min. \"ISSS\"",
        "consideraciones": "Tombolitico que se usa para tratar el ACV isquemico, embolia pulmonar masiva aguda.IMEST, y oclucion aguda de arteria perfiferica y CVC punteados.\nHay estrategias en base a peso seguido de una infusion de 30 min - 2 h.\nPx con IMEST puede provocar ariitmias de reperfusion o ritmos idioventriculares o acelerador",
        "mecanismo": "Desencadena la fibrinolisis al unirse a la fibrina en 1 punto y comvierte el plasminogeno en plamina.\nLatencia: Inmediata \nDuracion: actividad fibrinolitixa 1 h despues de suspendida la infusion."
      },
      {
        "nombre": "Tenecteplasa",
        "presentacion": "",
        "dosis_ataque": "Dosis total: 50 mg Max. Y es basado en el peso. Adm. En una dosis en bolo durante 5 min.",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "Trombolitico para el Tto de IAMCEST, ACV agudo. Otorga un efecto de mayor duracion.\nPuede causar arritmias por reperfusion y sangrado.",
        "mecanismo": "Promueve la fibrinolisis al unirse a la fibrina y convertir el plasminogeno en plasmina.\nLatencia: Inmediata.\nDuracion: 90-130 min."
      },
      {
        "nombre": "Abciximab",
        "presentacion": "",
        "dosis_ataque": "0.25 mg/kg Adm 10-20 min antes de la ICP seguido de una infusion.",
        "preparacion": "",
        "infusion": "Infusion post bolo: 0.125 mcg/kg/min Max 10 mcg/min durante 12 h.",
        "consideraciones": "Antiplaquetario inhibidor de la glicoproteina Iib/IIIa. Tto durante y despues de una ICP en IMCEST y despues de la instalacion del STENS carotideo.\nEn angina inestable y en IMCEST continuar durante 18-24 h.\nSe puede coadyubar conaspirina e infusion de heparina.",
        "mecanismo": "Bloquea los receptore plaquetarios IIb/IIIa"
      },
      {
        "nombre": "Eptifibatide",
        "presentacion": "",
        "dosis_ataque": "Dosis en SCA: 180 mcg/kg Max. 22.6 mg adm. Lo antes posible seguido de una infusion.",
        "preparacion": "",
        "infusion": "Infusion post carga: 2 mcg/kg/min Max 15 mg/h hasta el alta hospitalaria ICP o cirugia de bipass cardiaco,",
        "consideraciones": "Antiplaquetario , familia de los inhibidores de la glicoroteina Iib/IIIb.\nEn Px programados para Cx de derivacion suspender 2-4 h antes de la intervencion.\nPx para ICP adm segundo bolo 10 min despues del primero + infusion durante 24 h post ICP.\nPx con peso <154 lb (70kg) existe mayor riesgo de sangrado.",
        "mecanismo": "Bloquea los receptores Iib/IIIb e inhibe la agregacion plaquetaria."
      },
      {
        "nombre": "Estreptoquinasa",
        "presentacion": "1.5 millones UI",
        "dosis_ataque": "Stroke: 1.5 millones UI en 30 a 60 min.\nTEP: 250,000 UI en 30 min., luego 100,000 UI en 24 horas \"ISSS\"",
        "preparacion": "1 frasco + SSN 0.9% 250 ml. \"ISSS\"",
        "infusion": "",
        "consideraciones": "",
        "mecanismo": "Conversión del plasminógeno en plasmina lo cual degrada los coágulos de fibrina. Activador natural del plasminógeno."
      },
      {
        "nombre": "Tirofiban",
        "presentacion": "0.25 mg/ 1 ml \"Frasco de 50 ml\"",
        "dosis_ataque": "25 mcg /kg Adm. en 5 min. \"CC\"\nIAMNST: Bolus 0.4 mcg/kg/min, mantenimiento 0.1 mcg/kg/min.\nPrevio PCI: Bolus 25 mcg/kg/min, mantenimiento 0.15 mcg/kg/min. \"ISSS\"",
        "preparacion": "1 frasco + SSN 0.9% 200 ml. \"ISSS\"",
        "infusion": "0.15 mcg/kg/h durante 18-48 h según indicacion",
        "consideraciones": "Tto de SCA y antes y despues de una ICP.ocurrir sangrado o trombositopenia profunda si esto pasa suspender junto con cualquier otra infusion de heparinas.",
        "mecanismo": "Antiplaquetario, inhibidor de la proteina Iib/IIIa e inhibe asi la agregacion plaquetaria.\n2. Inhibidor de la glicoproteína IIb/IIIa plaquetaria, lo que impide la unión del fibrinógeno, del factor de Von Willebrand y de otros ligando adhesivos al receptor IIb/IIIa de las plaquetas activadas.\nLatencia: 10 min efecto del 90%\nDuracion: 4-8 h"
      }
    ]
  },
  {
    "familia": "OTROS MEDICAMENTOS",
    "medicamentos": [
      {
        "nombre": "Insulina",
        "presentacion": "100 U/ 1 ml \"Frasco de 10 ml\"",
        "dosis_ataque": "Glucosa >150 mg/dl: 1-2 UI/h incrementos según protocolo local de 0..5-1 UI/h. Rango: 1-20 UI/h a una Vel. Max. De 40 UI/h.\nCetoAD: Inicial 0.1 UI/kg/h con el Obj de disminuir glicemia en 50 mg/dl en la primera h. si no mejora valorar deshidratacion.\nBolus: 0.1 U/kg \"ISSS\"",
        "preparacion": "1 ml + SSN 0.9% 99 ml. 1 U = 1 ml. \"ISSS\"",
        "infusion": "Si glicemia >250 mg/dl: en CAD reducir dosis a 0.05-0.1 UI/kg/h e infundir liquidos nitrogenados con Dextrosa para mantenes Glucosa entre 150-250 mg/dl hasta resolver la CAD.\nInfusion: 0.1 U/Kg/hora \"ISSS\"",
        "consideraciones": "Insulina regular para control de la hiperglicemia en Px con cetoacidosis diabetica.\nConsiderar disminuir la glicemia si >150 mg/dl y definitivamente si es >180 mg/dl.\nSi el Px esta bien hidratado sin glicemia optima duplicar la dosis cada hora hasta que la glucosa baje a 50-75 mg/dl.\nControlar glucosa cd h. despues de cada cambio. Si existe rebote de hipoglicemia Adm Dextrosa oral o I.V.",
        "mecanismo": "Actúa en la vía especifica de los receptores de membrana en los tejidos diana para regular el mecanismo de los hidratos de carbona (glucosa)."
      },
      {
        "nombre": "Furosemida",
        "presentacion": "20 mg/2 ml",
        "dosis_ataque": "10 a 60 mg/hora. Dosis máxima 80 a 160 mg/hora \"ISSS\"",
        "preparacion": "25 Amp sin diluir en perfusora, 50 ml \"ISSS\"",
        "infusion": "10-40 mg/h. Si la diuresis es <1 ml/kg/h duplicar dosis. Max. 80-160 mg/h.\nVel. Max. 4 mg/min",
        "consideraciones": "Tto de edema por insuficiensia caediaca y enf. Hepatica o renal",
        "mecanismo": "Diuretico que inhibe la reabsorcion de iones de Na y Cl en los tubulos renales proximales y distales y en el asa de Henle. Resulta en la excrecion de Na- y K+ con el exceso de agua. 2. Producir natriuresis y obligar diuresis a través de la inhibición de la vía del cotransportador luminal Na+-K+-2Cl ubicado en la superficie de la porción gruesa ascendente del asa de henle.\nLatencia: 5 min. I.V\nDuracion: oral 6 h, I.V 2h"
      },
      {
        "nombre": "Bumetanida",
        "presentacion": "",
        "dosis_ataque": "",
        "preparacion": "",
        "infusion": "0.5-2 mg/h.",
        "consideraciones": "Diuretico mas potente que la furosemina. 1 mg de bumetanida = 40 mg de furosemida. Comunmente utilizada si el Px no responde a la furosemida.\nSi adm. Bolos que sea durante 1-2 min.",
        "mecanismo": "Latencia: 2-3 min efecto maximo 15-30 min\nDuracion: 2-3 h"
      },
      {
        "nombre": "Gluconato de calcio",
        "presentacion": "Gluconato al 10% (1 gr de Calcio = 93 mg de Calcio elemental). Ampolla de 10 ml.",
        "dosis_ataque": "",
        "preparacion": "6 ampollas + Dw 5% 500 ml \"ISSS\"",
        "infusion": "0.5 a 1.5 mg/Kg/h de Calcio Elemental \"ISSS\"",
        "consideraciones": "",
        "mecanismo": "Integridad funcional a nivel muscular y función cardíaca normal. Tratamiento y prevención de hipocalcemia, tratamiento de tetania, disturbios asociados a hiperkalemia."
      },
      {
        "nombre": "misoprostol",
        "presentacion": "",
        "dosis_ataque": "parto para prevenir hemorragia 600 mcg V.O #1 en atonia uterina 600 mg -800 mcg sub lingual (esperar 30 min)",
        "preparacion": "",
        "infusion": "",
        "consideraciones": "atonia uteria y hemorragia post parto.",
        "mecanismo": "comprimido 200 mcg empaque primario 28 comp."
      }
    ]
  }
];
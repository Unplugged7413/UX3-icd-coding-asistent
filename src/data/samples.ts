// Ukážkové klinické texty v španielčine (inšpirované formátom CodiEsp).
// V prototype slúžia na simuláciu vstupu modela.

export interface SampleText {
  id: string
  label: string
  text: string
}

export const sampleTexts: SampleText[] = [
  {
    id: 's1',
    label: 'Hypertenzia + diabetes',
    text: 'Paciente de 64 años con antecedentes de hipertensión arterial y diabetes mellitus tipo 2. En tratamiento con metformina y amlodipino. Presenta cifras tensionales elevadas en las últimas semanas. Se ajusta la medicación y se recomienda control de peso y dieta.',
  },
  {
    id: 's2',
    label: 'Pneumónia',
    text: 'Mujer de 71 años ingresa por fiebre, tos productiva y dificultad respiratoria de 4 días de evolución. Auscultación con estertores en base derecha. Radiografía: condensación pulmonar. Antecedente de EPOC. Se inicia antibioterapia intravenosa.',
  },
  {
    id: 's3',
    label: 'Zlomenina krčka stehna',
    text: 'Varón de 82 años que sufre caída en su domicilio con dolor intenso en cadera derecha y imposibilidad de la deambulación. Radiografía: fractura de cuello femoral. Se programa intervención quirúrgica. Antecedentes de osteoporosis postmenopáusica en la pareja no aplica.',
  },
  {
    id: 's4',
    label: 'Akútna pankreatitída',
    text: 'Hombre de 47 años con dolor epigástrico irradiado a espalda, náuseas y vómitos. Analítica: lipasa elevada. Antecedentes de hiperlipemia. Diagnóstico: pancreatitis aguda. Se indica ayuno, hidratación y control analítico.',
  },
  {
    id: 's5',
    label: 'Riedky výskyt (amyloidóza)',
    text: 'Paciente de 58 años con proteinuria nefrótica y hepatomegalia. Estudio histológico con depósito de amiloide AA secundario a proceso inflamatorio crónico. Se solicita electroforesis y valoración por nefrología. Cuadro infrecuente, pocos casos documentados en el servicio.',
  },
  {
    id: 's6',
    label: 'Krátky nešpecifický zápis',
    text: 'Paciente acude a consulta por molestias varias. Se revisa. Control.',
  },
]

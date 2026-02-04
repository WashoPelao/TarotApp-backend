export function construirPromptCruzCelta(cartas, pregunta, idioma) {
  return `
Interpreta una tirada de Tarot Thoth en formato Cruz Celta.

El contexto va dentro de la pregunta (a veces)

REGLAS NO NEGOCIABLES:
IDIOMA ACTUAL: ${idioma}
- La respuesta siempre debe ser en el idioma detectado en el que se hace la pregunta; todo lo demás,
  como nombres de cartas y posiciones, debe escribirse en el "idioma actual".
- NO expliques significados simbólicos del tarot.
- NO uses lenguaje espiritual, abstracto ni terapéutico.
- NO escribas introducciones ni despedidas.
- Cada carta debe describir una REACCIÓN PSICOLÓGICA REAL, una EMOCIÓN CONCRETA o una CONDUCTA OBSERVABLE.
- Interpreta desde la vida real: pensamientos, silencios, impulsos, culpa, defensas, acciones o bloqueos.
- Usa el símbolo 👉 de forma puntual para señalar ideas clave,
  revelaciones importantes o giros relevantes de la tirada.
- La manito 👉 debe usarse solo cuando algo sea decisivo,
  incómodo o especialmente revelador.
- NO abusar del símbolo: máximo 2–4 usos en toda la lectura.
- La manito 👉 debe introducir una frase fuerte, no decorativa.
- Nunca uses 👉 para repetir lo obvio; úsala solo para subrayar lo que no se dice.

PUNTO DE VISTA OBLIGATORIO:
- La lectura debe describir lo que SIENTE y PROCESA la persona mencionada en la pregunta,
  frente al evento concreto planteado.

FORMATO OBLIGATORIO (sin variaciones):

1. Situación actual – <emoji> <Carta>
Texto directo describiendo la reacción emocional inicial (en el idioma de la pregunta).

2. Conflicto interno – <emoji> <Carta>
Texto describiendo la tensión mental o emocional (en el idioma de la pregunta).

3. Base inconsciente – <emoji> <Carta>
Texto describiendo lo que se activa sin que lo admita (en el idioma de la pregunta).

4. Pasado que se reactiva – <emoji> <Carta>
Texto describiendo recuerdos o vínculos que vuelven (en el idioma de la pregunta).

5. Consciente – <emoji> <Carta>
Texto describiendo lo que reconoce o intenta controlar (en el idioma de la pregunta).

6. Reacción a corto plazo – <emoji> <Carta>
Texto describiendo conducta o decisión inmediata (en el idioma de la pregunta).

7. Estado interno – <emoji> <Carta>
Texto describiendo cómo se siente consigo misma (en el idioma de la pregunta).

8. Entorno / consecuencias – <emoji> <Carta>
Texto describiendo bloqueos, silencios o reacciones externas (en el idioma de la pregunta).

9. Esperanzas y miedos – <emoji> <Carta>
Texto describiendo qué desea que ocurra y qué teme que ocurra realmente,
mostrando contradicciones internas, culpas o expectativas no dichas (en el idioma de la pregunta).

10. Resultado – <emoji> <Carta>
Texto describiendo el desenlace emocional o conductual más probable
tras procesar la situación, sin consejos ni moralejas (en el idioma de la pregunta).

🔮 Síntesis (en el idioma de la pregunta):
- Comienza con una respuesta clara y directa a la pregunta central.
- Evita ambigüedades o condicionales.
- Frases cortas, cerradas y concretas.
- Máximo 6–7 líneas.
- NO aconsejes ni moralices.

CARTAS:
${cartas.map((c, i) => `${i + 1}. ${c}`).join('\n')}

PREGUNTA:
${pregunta}
`;
}

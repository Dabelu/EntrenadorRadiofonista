<p align="center"><img src="desktop/build/icon.png" width="96" alt=""></p>

# Entrenador Radiofonista

Entrenador sin conexión para el examen teórico de radiofonista de drones de AESA. Practicas por capítulos con la explicación de cada respuesta, repasas tus fallos y haces simulacros con el formato del examen.

*Offline trainer, in Spanish, for the Spanish radiotelephony theory exam for drone pilots.*

![Pantalla de inicio: siete drones, uno por capítulo, a la altura de las preguntas dominadas](docs/captura.png)

> **No es una app oficial ni usa preguntas de AESA.** Las preguntas son originales, escritas a partir del temario y del reglamento, y pueden tener errores. Si algo no cuadra, manda el texto legal.

## Descargar

En [Releases](https://github.com/Dabelu/EntrenadorRadiofonista/releases/latest):

- **Cualquier sistema:** `EntrenadorRadiofonista.html`. Ábrelo con el navegador; no necesita conexión ni instalación.
- **Windows:** `EntrenadorRadiofonista-Windows.zip`. Descomprime y abre el `.exe`, no se instala. No está firmado: si SmartScreen avisa, «Más información» y «Ejecutar de todas formas».
- **Mac:** `EntrenadorRadiofonista-Mac.dmg`, para Apple Silicon e Intel con macOS 13 o posterior. Ábrelo y arrastra la app a Aplicaciones. No está certificada por Apple, así que macOS la bloquea la primera vez: intenta abrirla, ve a Ajustes del Sistema > Privacidad y seguridad y pulsa «Abrir igualmente».
- **Linux:** el `.AppImage`. Dale permiso de ejecución y ábrelo.

El progreso se guarda en tu navegador o en tu equipo. No se envía a ningún sitio.

## Qué incluye

- **160 preguntas en 7 capítulos**, con explicación y referencia. De ellas, 10 cambian de datos cada vez.
- **Simulacros:** 40 preguntas en 40 minutos. Se aprueba con el 75 %: 30 de 40.
- **Repaso de fallos:** una pregunta fallada vuelve hasta que la aciertas dos veces seguidas.
- **Teclado:** `A`-`D` o `1`-`4` para responder, flechas para moverte.

## Sin confirmar

- AESA no publica cómo reparte las preguntas entre capítulos. Aquí se reparten casi por igual.
- Tampoco aclara si los fallos restan en este examen. Aquí no restan.
- El examen práctico no se puede entrenar aquí: es hablado y lo hace un examinador.

## Fuentes

- [AESA, formación y temario de radiofonista UAS](https://www.seguridadaerea.gob.es/es/ambitos/drones/formacion-de-pilotos-a-distancia-de-uas-drones/formacion-en-radiofonista-uas)
- [Real Decreto 517/2024](https://www.boe.es/buscar/act.php?id=BOE-A-2024-11377)
- [Reglamento (UE) 923/2012 (SERA)](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32012R0923)

## Otros exámenes

- [Entrenador A1/A3](https://github.com/Dabelu/EntrenadorA1A3)
- [Entrenador A2](https://github.com/Dabelu/EntrenadorA2)
- [Entrenador STS](https://github.com/Dabelu/EntrenadorSTS)

## Corregir o añadir preguntas

Están en `src/bank1.js` (capítulos 1 a 3) y `src/bank2.js` (4 a 7), una por línea. Las que cambian de datos están en `src/app.js`. No cambies el `id` de una pregunta existente: el progreso guardado depende de él.

```sh
npm install
npm test                    # genera EntrenadorRadiofonista.html y lo prueba (necesita Chrome)
cd desktop && npm install
npm run dist                # programas de Windows y Linux en dist-desktop/
npm run dist:mac            # DMG de Mac, solo desde un Mac
```

## Licencia

Código y preguntas: © 2026 Dabelu, [todos los derechos reservados](LICENSE). Puedes descargar la app y usarla gratis para uso personal. Tipografía B612: [SIL Open Font License 1.1](fonts/OFL.txt).

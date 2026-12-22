# CTF Deep Check — 2026-12-22

Usé un navegador real con JavaScript y pude leer **los 8 portales oficiales seleccionados**, junto con reglas, registros y premios. New Year falló inicialmente al importar un módulo JavaScript y cargó tras una recarga; su página de reglas generales falló con ERR_HTTP2_PROTOCOL_ERROR. El formulario de informes SANS exige login de Google, pero hay envío alternativo oficial por correo. Se revisaron ocho eventos existentes: **cinco con novedades o correcciones y tres sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **15 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. Al corte, el próximo retorno era `uoftctf-2027`, el **22/12/2026 a las 12:01:12 ART**, por fin de pausa, antes de la excepción de siete días. Esa hora transcurrió durante la revisión. Corte fijo: **22/12/2026 a las 11:57:06 ART**; no se recalculó la cola durante la investigación. Se consultaron los 59 informes procesados y sus commits de creación. Las novedades del JSON prevalecen sobre notas parciales sin cambios del mismo informe, como en JordanSec el 21/12.

Había diez candidatos habilitados; se seleccionaron los primeros ocho por prioridad e inicio. No hizo falta relleno. `dead-noctis-ctf-2027-quals` y `jerseyctf-vii-2027` quedaron fuera solo por el máximo, y no se cuentan entre los quince pausados. Todos los seleccionados carecen de estado. ASIS se seleccionó usando las fechas de referencia aún cargadas: sigue aplazado sin fecha nueva confirmada. SANS ya estaba en data/events.json por la carga de esta mañana; no se buscó como evento nuevo.

Orden final: `sans-holiday-hack-challenge-2026`, `operacion-carbon-2026`, `idkthectf-2026`, `asis-ctf-finals-2026`, `pothloe-ctf-2026`, `autoreply-ctf-2026`, `the-final-exploit-ctf-2026-quals`, `new-year-ctf-2027`.

- **SANS Holiday Hack:** se precisan cohorts privadas, categorías de evaluación y vías de envío. El registro Counter Hack incluye Argentina. El cierre de informes del 05/01 en cualquier zona de la Tierra no se convierte en cierre de inscripción. No hay límite formal de equipo publicado. [Instrucciones, desplegable Contest Instructions](https://www.sans.org/cyber-ranges/holiday-hack-challenge) · [Acceso al juego](https://2026.holidayhackchallenge.com/) · [Registro](https://account.counterhack.com/register) · [Formulario de informes con login](https://docs.google.com/forms/d/e/1FAIpQLScl8oBMDR28Bo79GXNzHTVxWeHpTCGsX4HKPhoNdtKkO765ow/viewform)
- **Operación Carbón:** cierre corregido al **27/12 a las 17:00 ART**, antes cargado a las 19:59 ART. Portada y reglas coinciden; se incorporan las nuevas reglas de puntuación, pistas y envíos. No se cambia start. [Portada](https://operacioncarbon.elhackeretico.com/) · [Reglas](https://operacioncarbon.elhackeretico.com/reglas) · [Registro](https://operacioncarbon.elhackeretico.com/registro)
- **idktheCTF:** se recupera URL y verificación oficiales tras el fallo del Scout. Premios y reglas conservan las condiciones previas; la corrección no se presenta como un nuevo premio o cambio de fechas. Sin costo o cierre publicados. [Portada y reglas](https://ctf.idktheflag.sh/) · [Premios](https://ctf.idktheflag.sh/prizes) · [Registro](https://ctf.idktheflag.sh/register)
- **AutoReply:** nuevos premios concretos por puesto de Vulners, HackerDNA y CyberDefenders, sujetos a requisitos de canje. No se confunden los logotipos de patrocinadores con premios adicionales. Se conserva el horario explícito de 24 horas y la prohibición de IA. [Portada y premios](https://autoreplypro.xyz/) · [Reglas](https://autoreplypro.xyz/rules) · [Registro](https://autoreplypro.xyz/register)
- **New Year:** el nuevo anuncio específico amplía a cinco integrantes y resuelve la discrepancia con el máximo anterior de tres. No cambia el calendario. Sin costo ni cierre publicados; unirse requiere login. [Ficha y anuncio 2027](https://ctf-spcs.mf.grsu.by/games/6) · [Reglas generales que fallaron](https://ctf-spcs.mf.grsu.by/posts/ac1a5b09)

Los overrides se usaron únicamente para selección, prioridad, orden, rotación y excepciones, incluida disponibilidad de registration_deadline; no se copiaron al resultado. Se conservan exactamente id, name y start de data/events.json. Solo se modifica end de Operación Carbón por confirmación oficial. Se omiten datos sin respaldo suficiente; no se afirma inscripción ni clasificación del usuario.

## Revisados sin cambios

- `asis-ctf-finals-2026` — Portada y Rules aún describen la clasificatoria de agosto. No se trasladan su máximo de cuatro o registro hasta fin del juego a la final aplazada. Discord identifica ASIS CTF, pero exige cuenta para leer anuncios. No se encontró nueva fecha ni condiciones oficiales de esta final. Se conserva la advertencia existente: start/end son referencia anterior, no calendario vigente. [Portada anterior](https://asisctf.com/) · [Reglas anteriores](https://asisctf.com/rules) · [Discord](https://discord.gg/Dk5jB8v38M)
- `pothloe-ctf-2026` — Mantiene 27–29/12 de 21:00 a 21:00 de Hamburgo, equivalentes a 17:00 ART, acceso online mundial, equipos de cualquier tamaño y prohibición de IA. Premios por anunciar solo para equipos presenciales en 40C3; assembly pendiente. No publica costo o cierre. Discord requiere cuenta para leer anuncios. Sin datos nuevos respecto de ayer. [Portada](https://pothloe.cc/) · [Discord](https://discord.gg/5VuaVn6gz2)
- `the-final-exploit-ctf-2026-quals` — Portada, Rules y Register mantienen inicio 29/12 a las 12:00 UTC, 48 horas, hasta cuatro, 70 finalistas y las divisiones y verificaciones ya registradas. Continúan la prohibición de agentes autónomos, ejecución humana y verificación de finalistas dentro de 48 horas. Registro abierto, sin costo ni cierre exacto publicados. No se infiere que el comienzo sea el cierre por la frase general de preparar la división antes del inicio. Sin novedades verificables para los campos faltantes. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro](https://ctf.voidteamjo.com/register)

```json
{
  "events": [
    {
      "id": "sans-holiday-hack-challenge-2026",
      "name": "SANS Holiday Hack Challenge 2026 — The Pyramid on the Ice",
      "start": "2026-11-18T17:00:00.000Z",
      "url": "https://www.sans.org/cyber-ranges/holiday-hack-challenge",
      "verified_by": [
        "oficial"
      ],
      "description": "Se amplían las instrucciones oficiales leídas en navegador: las cohorts privadas permiten comparar una clasificación con amigos, compañeros o equipo, pero no se publica un tamaño máximo de equipo formal. El informe se evalúa en categorías Best Customer Report, Most Creative, Best AI Orchestration y Overall Winner, además de menciones y ESNET. Se aceptan informes parciales. Hay envío por Google Form o por correo a SANSHolidayHackChallenge@counterhack.com; el formulario exige iniciar sesión de Google, mientras el correo es una alternativa oficial. Counter Hack ofrece registro público con correo, contraseña y país, incluido Argentina. No se enviaron datos ni se acredita inscripción del usuario. Se mantiene el 05/01/2027 en cualquier zona de la Tierra como cierre de informes y el end existente equivalente al 06/01 a las 08:59 ART; no es un cierre de inscripción ni de acceso al juego. No se asigna registration_deadline. La página contiene una referencia antigua a publicación de writeups desde noviembre de 2025; no se transforma en una fecha nueva para 2026."
    },
    {
      "id": "operacion-carbon-2026",
      "name": "Operación Carbón 2026",
      "start": "2026-12-25T08:00:00.000Z",
      "url": "https://operacioncarbon.elhackeretico.com/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "end": "2026-12-27T20:00:00Z",
      "description": "Cambio oficial confirmado por portada y nueva página de reglas: el cierre pasa del 27/12/2026 a las 23:59 CET previamente cargado a las 21:00 de Madrid (20:00 UTC, 17:00 ART). Se corrige end de 22:59 UTC a 20:00 UTC; start no cambia y el torneo queda en 60 horas. Las reglas confirman juego individual y una cuenta por persona, flags personales, prohibición de compartir soluciones antes del fin y de atacar infraestructura. Se publican tres retos fáciles de 80 puntos, cinco medios de 120 y cuatro difíciles de 150; primer resolutor suma cinco. Hay cuatro ajustes cada doce horas de un 10 % del valor inicial, entre 60 % y 140 %, y tres pistas por reto con penalización personal de 10 % cada una. Los puntos quedan fijados al resolver; desempata quien alcanzó antes la puntuación. Límite de veinte envíos de flag por reto cada quince minutos. Registro abierto sin cierre o costo publicados; no se infiere gratuidad ni una ampliación de elegibilidad geográfica."
    },
    {
      "id": "idkthectf-2026",
      "name": "idktheCTF 2026",
      "start": "2026-12-26T01:00:00.000Z",
      "url": "https://ctf.idktheflag.sh/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "description": "Se restituye la URL del sitio oficial y la verificación oficial, reemplazadas por CTFtime en la carga diaria de hoy tras un fallo de acceso. Portada, reglas, registro y premios ahora son legibles en navegador; es una corrección de fuente, no un cambio de condiciones. Se mantienen los 78 premios y más de $39.800 de valor equivalente estimado ya registrados, con restricciones propias de patrocinadores y sin efectivo garantizado. El registro agrega protección reCAPTCHA visible; no se interactuó con ella. No publica cierre ni costo, por lo que no se completan esos campos por suposición. Continúan la asistencia de IA dirigida por una persona y la prohibición de resolución o acceso autónomos. Se conserva la elegibilidad general incorporada por CTFtime esta mañana sin reconfirmar admisión a todos los premios. Las fechas visibles carecen de zona rotulada: se preservan exactamente start, end y sus segundos."
    },
    {
      "id": "autoreply-ctf-2026",
      "name": "AutoReply CTF 2026",
      "start": "2026-12-28T09:00:00.000Z",
      "url": "https://autoreplypro.xyz/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "prizes": "Top 3 individual: Vulners Professional por 12/6/3 meses; HackerDNA Pro por 4 meses cada uno; CyberDefenders Pro por 3/2/1 meses. Sujetos a requisitos de canje.",
      "description": "La portada sustituye el anuncio genérico anterior de dominios XYZ y vouchers de SkillBit/CyberDefenders por un reparto concreto para los tres mejores jugadores individuales: Vulners Professional de doce, seis y tres meses; HackerDNA Pro de cuatro meses para cada puesto; CyberDefenders Pro de tres, dos y un mes. Todos dependen de los requisitos de canje de los patrocinadores, que no acreditan acceso del usuario a cada premio. XYZ y SkillBit siguen como patrocinadores, pero su presencia no demuestra premios adicionales concretos. Rules mantiene participación individual y prohibición de toda asistencia de IA durante el concurso. Se conserva el calendario explícito del 28–29/12 a las 12:00 GMT+3, 24 horas, aunque la introducción continúa diciendo seis horas. El registro público no publica costo ni cierre; no se inventan."
    },
    {
      "id": "new-year-ctf-2027",
      "name": "New Year CTF 2027",
      "start": "2027-01-09T09:00:00.000Z",
      "url": "https://ctf-spcs.mf.grsu.by/games/6",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "team_size": "1–5 integrantes",
      "description": "La ficha oficial 2027 publica un nuevo anuncio que aumenta expresamente el máximo de equipo a cinco jugadores desde este evento, permitiendo jugar solo o con hasta cuatro compañeros. El rótulo de la ficha ahora también dice cinco jugadores. Se sustituye el máximo de tres y la discrepancia registrados el 20/12: el anuncio específico de esta edición prevalece sobre las reglas generales anteriores. Se mantienen 24 horas y fechas existentes del 09–10/01/2027; no se proponen cambios de start o end. El primer intento falló al importar un módulo JavaScript; una recarga permitió leer la ficha completa. La página de reglas generales falló con ERR_HTTP2_PROTOCOL_ERROR, sin impedir verificar el cambio explícito en la ficha. Unirse al juego requiere login; no se publican costo ni cierre de registro y no se confirma una nueva condición geográfica."
    }
  ]
}
```

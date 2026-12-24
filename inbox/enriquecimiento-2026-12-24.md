# CTF Deep Check — 2026-12-24

Usé un navegador real con JavaScript y pude leer **los 8 sitios oficiales principales seleccionados**, además de reglas, registros, términos, premios e invitaciones públicas de Discord. ASIS continúa mostrando una edición anterior, sin confirmar las condiciones de la final aplazada. Se revisaron ocho eventos existentes: **tres con novedades o correcciones y cinco sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **11 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo retorno es `tryhackme-advent-of-cyber-2026`, el **25/12/2026 a las 12:08:20 ART**, por fin de pausa; `microsoft-wicys-ctf-2027`, `entropy-ctf-2027` y `questcon-ctf-2027` retornan al mismo instante. Ninguna excepción de siete días de esos eventos se activa antes. Corte fijo de selección: **24/12/2026 a las 12:04:36 ART**. Se tomó la revisión procesada más reciente de cada evento y la hora de su commit de creación; las novedades del JSON prevalecen sobre notas parciales sin cambios del mismo informe.

Había 29 candidatos: 18 habilitados y 11 pausados. Se tomaron los primeros ocho por prioridad e inicio efectivo; no hizo falta relleno. Diez habilitados quedaron fuera únicamente por el máximo de ocho, y no se cuentan como excluidos por rotación. Todos los seleccionados carecen de estado. Carbón, idktheCTF, ASIS, pothloe, AutoReply y The Final Exploit entraron por comienzo en los próximos siete días; GaianSpace también cumple la excepción por cierre, además de haber terminado su pausa. Para ASIS se usaron las fechas de referencia aún cargadas solo para la selección: sigue aplazado sin fecha nueva confirmada.

Orden final: `sans-holiday-hack-challenge-2026`, `operacion-carbon-2026`, `idkthectf-2026`, `asis-ctf-finals-2026`, `pothloe-ctf-2026`, `autoreply-ctf-2026`, `the-final-exploit-ctf-2026-quals`, `gaian-space-perihelion-ctf-2027`.

- **Operación Carbón:** las reglas ahora distribuyen los doce retos en uno fácil, siete medios y cuatro difíciles; antes constaban tres, cinco y cuatro. Mantiene los valores iniciales 80/120/150 y las demás reglas de puntuación. Sin cambios de calendario. [Portada](https://operacioncarbon.elhackeretico.com/) · [Reglas](https://operacioncarbon.elhackeretico.com/reglas) · [Registro](https://operacioncarbon.elhackeretico.com/registro)
- **AutoReply:** portada y reglas reemplazan la participación individual por equipos de cualquier tamaño. Se corrigen team_size, eligibility y la referencia de premios a equipos. El calendario detallado dice 28–29/12 a las 12:00 GMT+3 (09:00 UTC), pero el contador rotula inicio a las 14:00 UTC. Se conserva start/end por contradicción oficial pendiente de aclaración. La introducción ya dice 24 horas. Registro sin costo o cierre publicados; no se inventan. [Portada, calendario y premios](https://autoreplypro.xyz/) · [Reglas](https://autoreplypro.xyz/rules) · [Registro](https://autoreplypro.xyz/register)
- **GaianSpace:** se incorpora la autorización explícita de asistentes y agentes de IA para conducir la consola, con responsabilidad del equipo y alcance limitado a sus satélites. Los términos aún exigen flags manuales; la autorización no se extiende al envío automatizado. Su cierre del 30/12 a las 15:00 ART ya estaba cargado y solo se reconfirma. No se publica costo. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Términos](https://gaian.space/ctf/terms/) · [Registro](https://gaian.space/ctf/signup/)

Los overrides se usaron únicamente para seleccionar y ordenar, incluida disponibilidad del cierre, rotación y excepciones; no se copiaron al resultado. Se conservan exactamente id, name y start de data/events.json. No se proponen cambios de fechas. Solo se incluyen campos nuevos o corregidos con respaldo oficial; no se afirma inscripción ni clasificación del usuario.

## Revisados sin cambios

- `sans-holiday-hack-challenge-2026` — Portada e instrucciones desplegadas mantienen gratuidad, cohorts privadas sin máximo formal publicado, categorías de informes y cierre del 05/01/2027 en cualquier zona de la Tierra; resultados el 20/01. Son datos ya registrados. El acceso al juego requiere cuenta Counter Hack y el formulario público incluye Argentina, sin costo ni cierre de altas publicados. El cierre de informes no se transforma en registration_deadline. Persiste una referencia antigua a writeups desde noviembre de 2025; no se convierte en calendario 2026. No hubo fallo de carga ni novedades para los faltantes. [Portada e instrucciones](https://www.sans.org/cyber-ranges/holiday-hack-challenge) · [Acceso](https://2026.holidayhackchallenge.com/) · [Registro](https://account.counterhack.com/register)
- `idkthectf-2026` — Portada, reglas, registro y premios legibles: mismos 78 premios y más de USD 39.800 de valor equivalente estimado, Top 5 y restricciones de patrocinadores ya registradas. Se mantienen asistencia de IA dirigida por una persona y prohibición de resolución o acceso autónomos. Las fechas visibles carecen de zona rotulada; se preservan start/end y sus segundos. Registro sin costo o cierre publicados. Discord muestra invitación del evento y exige cuenta para leer anuncios. No se deduce que cumplir una edad garantice todos los premios. [Portada y reglas](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [Premios](https://ctf.idktheflag.sh/prizes) · [Discord](https://discord.gg/Z3qpEChkM)
- `asis-ctf-finals-2026` — El sitio carga, pero portada y Rules aún corresponden al clasificatorio de agosto; FAQ describe Tech Olympics de septiembre/octubre. No se trasladan esas reglas, elegibilidad, máximo de cuatro o registro hasta fin del juego a la final aplazada. Discord identifica ASIS CTF y exige cuenta para leer anuncios; la ficha existente de CTFtime devuelve HTTP 404. Sin nueva fecha o condiciones oficiales de la final. Se conserva la advertencia de que start/end son calendario anterior de referencia, sin vigencia confirmada. [Portada anterior](https://asisctf.com/) · [Reglas](https://asisctf.com/rules) · [FAQ de otra competencia](https://asisctf.com/faq) · [Discord](https://discord.gg/Dk5jB8v38M) · [CTFtime, 404](https://ctftime.org/event/3062/)
- `pothloe-ctf-2026` — Portada mantiene 27–29/12 de 21:00 a 21:00 de Hamburgo, equivalentes a 17:00 ART; online abierto a todos, equipos de cualquier tamaño y sin IA. Premios siguen por anunciar solo para equipos presenciales en 40C3; ubicación de assembly pendiente. No hay costo o cierre de inscripción publicados ni enlaces a reglas o registro adicionales. Discord muestra invitación, pero exige cuenta para leer anuncios. Sin novedades. [Portada](https://pothloe.cc/) · [Discord](https://discord.gg/5VuaVn6gz2)
- `the-final-exploit-ctf-2026-quals` — Portada, Rules y Register mantienen inicio 29/12 a las 12:00 UTC, 48 horas, máximo cuatro, 70 finalistas y las divisiones y verificaciones ya cargadas. International admite equipos fuera de Jordania; se mantienen prohibición de agentes autónomos y verificación de finalistas dentro de 48 horas. Registro abierto con verificación humana, sin costo ni cierre exacto publicados. No se interpreta preparar la división antes del inicio como un cierre de inscripción preciso. No se enviaron datos ni se interactuó con la verificación. No hubo fallo de carga. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro](https://ctf.voidteamjo.com/register)

```json
{
  "events": [
    {
      "id": "operacion-carbon-2026",
      "name": "Operación Carbón 2026",
      "start": "2026-12-25T08:00:00.000Z",
      "url": "https://operacioncarbon.elhackeretico.com/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "description": "Las reglas oficiales cambian la distribución de los doce retos: ahora hay uno fácil de 80 puntos, siete medios de 120 y cuatro difíciles de 150, frente a tres fáciles, cinco medios y cuatro difíciles registrados. Se mantienen primer resolutor +5, cuatro ajustes cada doce horas del 10 % inicial entre 60 % y 140 %, tres pistas de penalización personal del 10 % inicial, puntos fijados al resolver, desempate por alcanzar antes la puntuación y veinte envíos por reto cada quince minutos. Portada y reglas siguen coincidiendo en 25/12 a las 09:00 hasta 27/12 a las 21:00 CET, 60 horas; no se cambian fechas. Registro abierto sin costo ni cierre publicados. No hay confirmación oficial de ampliación geográfica."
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
      "team_size": "sin límite de integrantes; un único equipo por jugador",
      "eligibility": "Participación en equipos de cualquier tamaño; cada jugador pertenece a un único equipo",
      "prizes": "Top 3 equipos: Vulners Professional por 12/6/3 meses; HackerDNA Pro por 4 meses cada uno; CyberDefenders Pro por 3/2/1 meses. Sujetos a requisitos de canje de patrocinadores.",
      "description": "Cambio oficial de participación: la portada indica Team size Unlimited y las reglas permiten equipos de cualquier tamaño, con un único equipo por jugador. Se reemplaza la modalidad individual registrada; los premios ya conocidos pasan a describirse para los tres mejores equipos. Las reglas mantienen prohibición de toda asistencia de IA, de fuerza bruta y de compartir flags, pistas o writeups entre equipos antes del cierre; solo se permite una instancia activa por vez. El calendario detallado conserva 28–29/12 a las 12:00 GMT+3 (09:00 UTC), 24 horas, pero el contador muestra inicio el 28/12 a las 14:00 UTC. Esta contradicción oficial no permite establecer una corrección inequívoca: se preservan exactamente start y end existentes y queda pendiente aclaración del organizador. El registro público no publica costo ni cierre de inscripción."
    },
    {
      "id": "gaian-space-perihelion-ctf-2027",
      "name": "GaianSpace Perihelion CTF 2027",
      "start": "2027-01-02T18:00:00.000Z",
      "url": "https://gaian.space/ctf/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "description": "Se amplían las condiciones oficiales de herramientas: portada y reglas permiten expresamente asistentes y agentes de IA, incluso para conducir la consola; sus acciones son responsabilidad del equipo y el alcance se limita a sus propios satélites mediante el ground link. La colaboración o asistencia externa al equipo y la fuerza bruta de envíos siguen prohibidas. Los términos de uso mantienen que las flags se envían manualmente y prohíben automatizar su envío, por lo que la autorización de agentes no se interpreta como autorización de envío automático. Se describe una flota de satélites simulados con software de vuelo abierto, misiones encadenadas por categoría y puntos fijos. Inicio y fin, cierre de inscripción del 30/12 a las 18:00 UTC, equipos de uno a tres, elegibilidad y premios ya constaban: se reconfirman sin duplicarlos como novedad. No se publica costo."
    }
  ]
}
```

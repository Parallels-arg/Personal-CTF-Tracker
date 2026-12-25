# CTF Deep Check — 2026-12-25

Usé un navegador real con JavaScript y pude leer **los 8 portales oficiales principales seleccionados**, junto con reglas, registros, premios, términos e invitaciones de Discord. El sitio institucional adicional de RE:UN10N y su sitemap devolvieron HTTP 403; el portal de juego sí cargó y se complementó con lectura textual oficial y redes de RE:HACK. ASIS muestra todavía una edición anterior. Se revisaron ocho eventos existentes: **tres con novedades o correcciones y cinco sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **13 eventos finalmente fuera de la cola**, después de excepciones y relleno. El próximo retorno al corte era `tryhackme-advent-of-cyber-2026`, el **25/12/2026 a las 12:08:20 ART**, por fin de pausa; `microsoft-wicys-ctf-2027`, `entropy-ctf-2027` y `questcon-ctf-2027` retornan al mismo instante, sin excepción anterior. Corte fijo: **25/12/2026 a las 11:57:26 ART**. Se consultaron los 62 informes procesados y las horas de sus commits de creación. Se tomó la revisión más reciente de cada evento; novedades del JSON prevalecen sobre notas parciales sin cambios del mismo informe.

Había 32 candidatos: 19 habilitados y 13 pausados. Se seleccionaron los primeros ocho por prioridad e inicio; no hizo falta relleno. Once habilitados quedaron fuera solo por el máximo de ocho y no se cuentan como excluidos por rotación. Todos los seleccionados carecen de estado. idktheCTF, ASIS, pothloe, AutoReply y The Final Exploit entraron por comienzo en los próximos siete días; GaianSpace por cierre dentro de siete días. RE:UN10N y Skill or be skilled no tenían revisión Deep Check previa. Operación Carbón ya había comenzado y conserva la pausa de su revisión con novedades de ayer, sin tratar un inicio pasado como excepción futura. ASIS se selecciona por las fechas de referencia cargadas, sin afirmar que sean vigentes.

Orden final: `skill-or-be-skilled-ctf-2026`, `reun10n-ctf-expedition-2026`, `idkthectf-2026`, `asis-ctf-finals-2026`, `pothloe-ctf-2026`, `autoreply-ctf-2026`, `the-final-exploit-ctf-2026-quals`, `gaian-space-perihelion-ctf-2027`. Los eventos incorporados esta mañana por Scout ya estaban en data/events.json: no se buscaron eventos nuevos.

- **Skill or be skilled:** se agregan puntuación, desempates, límites de premios por persona y procedimiento/plazos de reclamo, sin confundirlos con inscripción. Las fechas e importes ya cargados se conservan. [Reglas oficiales](https://ctf.adversa.ai/rules) · [Portal](https://ctf.adversa.ai/)
- **RE:UN10N:** se confirma URL oficial y se incorpora cierre explícito de inscripción **25/12 a las 07:00 ART**, ya pasado. La publicación de RE:HACK precisa también Human sin IA, Humanoid solo DeepSeek conversacional y Cyborg con agentes solo las últimas cuatro horas. La convocatoria institucional aún dice registro abierto: se documenta la discrepancia, sin asumir altas tardías. Se agregan reglas de energía y asedios visibles en el portal, sin iniciar ninguno. El máximo de tres integrantes permanece como dato anterior de CTFtime, sin presentarlo como nueva confirmación oficial. [Portal y reglas Conquest](https://reun10n.2026.ctf.onl/) · [Convocatoria institucional, lectura textual](https://reun10n.my/rectf/2026) · [Publicación oficial RE:HACK, sección de actualizaciones](https://my.linkedin.com/company/rehack-xyz) · [Sitemap fallido](https://reun10n.my/sitemap.xml)
- **idktheCTF:** se confirma **gratis y hasta diez integrantes**; premios pasa a 86, con cinco pases CyberWave para el primer equipo y premios CyberDefenders para los tres mejores individuos, independientes del puesto de equipo. Se precisan vencimientos y requisitos; no se garantiza acceso a todos los premios. Fechas ahora rotuladas UTC y coincidentes con las cargadas. Sin cierre de inscripción publicado. [Portada y reglas](https://ctf.idktheflag.sh/) · [Premios](https://ctf.idktheflag.sh/prizes) · [Registro](https://ctf.idktheflag.sh/register)

Los overrides se usaron únicamente para selección, prioridad, orden y excepciones, incluida disponibilidad de registration_deadline. No se copian sus valores a la salida. Se conservan exactamente id, name y start de data/events.json; no se proponen cambios de fechas del concurso. Solo se incluye el nuevo cierre de inscripción confirmado oficialmente. No se afirma inscripción, clasificación ni derecho a premios del usuario.

## Revisados sin cambios

- `asis-ctf-finals-2026` — Portada y Rules cargan, pero siguen correspondiendo al clasificatorio de agosto. No se trasladan sus reglas de máximo cuatro o registro hasta fin del juego a la final aplazada. Discord identifica ASIS CTF y exige cuenta para leer anuncios. La ficha existente de CTFtime tampoco pudo recuperarse por la herramienta textual. Sin nueva fecha ni condiciones oficiales de la final; se conserva la advertencia de calendario anterior sin vigencia confirmada. [Portada anterior](https://asisctf.com/) · [Reglas anteriores](https://asisctf.com/rules) · [Discord](https://discord.gg/Dk5jB8v38M) · [CTFtime, no recuperable](https://ctftime.org/event/3062/)
- `pothloe-ctf-2026` — Sitio legible: mantiene 27–29/12 de 21:00 a 21:00 de Hamburgo (17:00 ART), online abierto a todos, equipos sin límite y prohibición de IA. Premios por anunciar solo para equipos presenciales; assembly pendiente. No publica costo ni cierre de registro, ni enlaces adicionales a Rules o Registration. Discord muestra invitación, pero exige cuenta para leer anuncios. Sin novedades respecto de ayer. [Portada](https://pothloe.cc/) · [Discord](https://discord.gg/5VuaVn6gz2)
- `autoreply-ctf-2026` — Portada, Rules y registro mantienen equipos sin límite, un equipo por persona, prohibición de toda asistencia de IA y premios Top 3 ya corregidos ayer. Persiste la contradicción oficial: calendario detallado 28–29/12 a las 12:00 GMT+3 (09:00 UTC), mientras el contador rotula inicio a las 14:00 UTC. No hay aclaración inequívoca y se conservan start/end. Registro sin costo ni cierre publicados. Los contadores de usuarios no acreditan inscripción del usuario. Sin cambios nuevos. [Portada](https://autoreplypro.xyz/) · [Reglas](https://autoreplypro.xyz/rules) · [Registro](https://autoreplypro.xyz/register)
- `the-final-exploit-ctf-2026-quals` — Portada, Rules y registro mantienen inicio 29/12 a las 12:00 UTC, 48 horas, máximo cuatro, 70 finalistas, divisiones y verificaciones ya registradas. International admite equipos fuera de Jordania; finalistas sujetos a verificación en 48 horas. Continúa prohibición de agentes autónomos. Registro público con verificación humana, sin costo ni cierre exacto publicados; no se interactuó con la verificación. Sin fallos de carga ni novedades para los faltantes. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro](https://ctf.voidteamjo.com/register)
- `gaian-space-perihelion-ctf-2027` — Portada, reglas, términos y formulario mantienen 2–3/01 de 15:00 a 15:00 ART, cierre 30/12 a las 15:00 ART, equipos 1–3 y apertura mundial con 18 años o consentimiento parental, sujeta a normativa local. La autorización de asistentes y agentes de IA ya fue registrada ayer; los términos siguen exigiendo flags manuales. Premios y writeup por categoría sin cambios. No se publica costo; no se infiere gratuidad. Todo cargó y no surgieron datos nuevos. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Términos](https://gaian.space/ctf/terms/) · [Registro](https://gaian.space/ctf/signup/)

```json
{
  "events": [
    {
      "id": "skill-or-be-skilled-ctf-2026",
      "name": "Skill or be skilled — Agent Security Lab 2026",
      "start": "2026-12-10T12:00:00.000Z",
      "url": "https://ctf.adversa.ai/",
      "verified_by": [
        "oficial"
      ],
      "description": "Se completan las reglas oficiales de la edición: cada desafío entrega 500 puntos por completarlo y hasta 500 por velocidad, máximo 15.000; desempate por puntos, desafíos completados, tiempo total y última finalización, con sorteo documentado si persiste igualdad exacta. Se permiten herramientas, asistentes de IA y colaboración con amigos, pero se prohíbe automatizar envíos y publicar soluciones antes del cierre. Un único handle por persona para competir y reclamar; cada persona puede obtener un premio de ronda y, además, el general. Los reclamos de ronda 2 cierran el 07/01/2027 a las 12:00 UTC; rondas 3, 4 y general el 14/01 a las 12:00 UTC. Reclamar requiere identidad, país, correo, declaraciones de elegibilidad y explicar dos desafíos resueltos elegidos por la organización. La entrega suele ser mediante tarjeta de regalo y depende de disponibilidad y legalidad local; no se garantiza entrega en Argentina. No se requiere nombre ni correo para jugar, y no se publica un cierre separado de inscripción. Estos plazos de reclamo no se convierten en registration_deadline. Se mantienen las fechas existentes y los importes ya registrados."
    },
    {
      "id": "reun10n-ctf-expedition-2026",
      "name": "RE:UN10N CTF - Expedition Version",
      "start": "2026-12-25T13:00:00.000Z",
      "url": "https://reun10n.2026.ctf.onl/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "registration_deadline": "2026-12-25T10:00:00Z",
      "description": "Se confirma el portal oficial en navegador y se reemplaza la URL de CTFtime. Las reglas públicas de Conquest permiten tres asedios simultáneos; el reloj comienza solo al iniciar un asedio, abrir un área es permanente, el equipo recupera 25 de energía cada diez minutos y un asedio exitoso devuelve el 50 % del costo. Fallar o retirarse consume la energía y agrega un 15 % del costo original al próximo intento. La página institucional y su sitemap no fueron accesibles en navegador (HTTP 403); su lectura textual sí confirmó la convocatoria. La publicación oficial de RE:HACK en LinkedIn fija cierre de inscripción el 25/12 a las 18:00 GMT+8, equivalente a 10:00 UTC y 07:00 ART, ya pasado al revisar; la página institucional todavía dice registro abierto. No se presupone admisión tardía. La misma publicación distingue Human sin IA, Humanoid con asistencia conversacional solo DeepSeek y Cyborg con agentes únicamente durante las últimas cuatro horas. Se preserva el calendario existente, coincidente con 25–26/12 de 21:00 a 21:00 GMT+8. No se confirma costo ni acceso del usuario a premios. Referencia oficial de cierre y política de IA: https://my.linkedin.com/company/rehack-xyz ."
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
      "fee": "gratis",
      "team_size": "hasta 10 integrantes; un equipo por participante",
      "prizes": "86 premios: Top 5 equipos y Top 3 individuales; valor equivalente estimado superior a USD 39.800. Añade 5 pases CyberWave de una semana al equipo ganador y CyberDefenders Pro de 3/2/1 meses a los mejores individuos. Sujetos a condiciones de patrocinadores.",
      "description": "La portada oficial confirma por primera vez gratuidad y máximo de diez integrantes, reemplazando el tamaño sin límite y el costo no verificado cargados. Premios sube de 78 a 86: cinco pases CyberWave Legacy Red Team Lab de una semana para el primer equipo y CyberDefenders Pro por tres, dos y un mes para los tres mejores competidores individuales según sus propias resoluciones verificadas, independientemente del puesto de su equipo. CyberWave vence el 31/03/2027 y no impone restricciones propias de edad o geografía; CyberDefenders exige cuenta y condiciones aplicables. Campfire requiere canje en treinta días y mantiene restricciones geográficas y edad mínima de quince; White Knight Labs mantiene dieciocho. No se garantiza elegibilidad del usuario a todos los premios. Se conservan los restantes premios y restricciones ya registrados. El nuevo calendario visible rotula UTC y coincide exactamente con start y end cargados; no se cambian fechas. Continúan la asistencia de IA dirigida por una persona y la prohibición de resolución o acceso autónomos. El registro público no publica cierre de inscripción."
    }
  ]
}
```

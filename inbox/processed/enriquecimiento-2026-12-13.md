# CTF Deep Check — 2026-12-13

Usé un navegador real con JavaScript y pude leer **8 sitios oficiales de eventos: siete portadas principales y el portal específico alternativo de BSides Algiers**. El sitio raíz de Shellmates y su sitemap siguen mostrando el despliegue pausado; la búsqueda de esta misma edición encontró un anuncio oficial en LinkedIn que enlaza el portal de inscripción, agenda, FAQ y reglas. También leí formularios, páginas de reglas y premios, sitios de organizadores, invitaciones de Discord y fichas existentes de CTFtime. No se enviaron formularios ni se crearon cuentas.

La rotación dejó **10 eventos finalmente fuera de la cola**, tras aplicar excepciones y relleno. El próximo en volver es `jerseyctf-vii-2027`, el **2026-12-15 a las 12:09:01 ART**, por fin de pausa, anterior a su entrada por la excepción de próximos siete días. Cola fijada el **13/12/2026 a las 12:03:03 ART**. Se tomó la revisión procesada más reciente de cada evento, reemplazando cualquier pausa anterior cuando hubo novedades, y se comparó fin de pausa con inicio o cierre efectivos menos siete días.

Había **cinco candidatos habilitados**. BSides y Backdoor entraron por inicio en los próximos siete días. Se completó hasta ocho con `idkthectf-2026`, `pothloe-ctf-2026` y `bitsctf-2027`, revisados el 08/12, los pausados más antiguos disponibles fuera de las últimas 24 horas; a igual revisión se conservó el orden de inicio. Orden final: `bsides-algiers-2026-ctf`, `backdoorctf-2026`, `blackpanda-labs-ctf-2026`, `la-ctf-2027`, `nullorigin-ctf-qualifier-2027`, `idkthectf-2026`, `pothloe-ctf-2026`, `bitsctf-2027`. Los ocho carecen de estado en status.json. Solo se investigaron eventos existentes.

**BSides: portal oficial específico, condiciones y reglas confirmadas.** El anuncio de Shellmates enlaza un portal legible que confirma juego online desde cualquier país, gratuidad y hasta cinco integrantes. El cierre del **14/12 a las 20:00 de Argel = 16:00 ART** corresponde exclusivamente al formulario presencial. La FAQ y el formulario aclaran que quienes juegan online no se inscriben allí: no se carga ese instante como cierre del CTF online. Su reglamento prohíbe toda asistencia de IA, incluidos agentes, modelos locales, asistentes de código y respuestas generadas de buscadores. La agenda del CTF conserva 17/12 a las 16:00 ART hasta 19/12 a las 04:00 ART; los horarios generales de apertura y ceremonia son distintos. Se publican premios Top 3 sin aclarar si los equipos online son elegibles. [Anuncio oficial](https://www.linkedin.com/posts/shellmates-club_bsidesalgiers-cybersecurity-ctf-activity-7536905817342586882-RF7-) · [Portal, agenda, premios y FAQ](https://bsides-registrations.shellmates.club/) · [Reglas](https://bsides-registrations.shellmates.club/rules) · [Formulario solo presencial](https://bsides-registrations.shellmates.club/register) · [Discord](https://discord.gg/nt7U5q8gtW) · [CTFtime](https://ctftime.org/event/3475/)

**Backdoor: portada recuperada, divisiones de IA y premios públicos.** Ahora es legible y distingue Open con asistencia de LLM, por defecto, de Human-Led con uso limitado y elección al registrarse. Dataflow patrocina premios pwn y rev Human-Led de $125 cada uno. Las reglas completas y la página de premios redirigen a login; el enlace de registro devuelve HTTP 404 con «This track is not on the album.». El nuevo Discord oficial identifica BackdoorCTF, pero sus canales requieren cuenta. Se incorpora la URL oficial sin atribuir permisos de IA adicionales ni completar costo, cierre, tamaño máximo o elegibilidad. [Portada](https://backdoor.infoseciitr.in/) · [Reglas con login](https://backdoor.infoseciitr.in/rules) · [Premios con login](https://backdoor.infoseciitr.in/prizes) · [Registro con error](https://backdoor.infoseciitr.in/register) · [Discord](https://discord.gg/TFJRFCuE83)

**BlackPanda: corrección del fin.** data/events.json volvió a tener end igual a start. La ficha oficial publica seis horas, del 20/12 a las 08:30 hasta las 14:30 UTC (05:30–11:30 ART), por lo que solo se corrige end. Se conserva el inicio original. La ficha indica «Open until 15 Dec 2026», sin hora ni zona; no se inventa un instante ISO. El acceso mundial gratuito, hasta cuatro integrantes, Instagram y WhatsApp obligatorios, portal dedicado y registro con sesión ya estaban verificados y no se presentan como novedades. [Organizador](https://blackpandalabs.in/events/blackpanda-labs-ctf-2026) · [Ficha y calendario](https://ctf7.com/events/blackpanda-labs-ctf-2026/) · [Portal dedicado](https://ctfbpl.ctf7.com/) · [Registro](https://ctf7.com/console/events/blackpanda-labs-ctf-2026/register/)

**idktheCTF: premios ampliados y reglas explícitas.** Agregó SkillBit, Campfire Security Hacker Club, vouchers kMAPTA/kWAPTA y certificados Top 10/Top 50 a los dominios .xyz. La descripción del JSON detalla el reparto publicado. Prohíbe resoluciones totalmente autónomas, cuentas compartidas o múltiples y pertenecer a más de un equipo; no se interpreta esto como prohibición general de toda asistencia de IA. El formulario no informa costo, cierre o elegibilidad precisa. Las fechas visibles no rotulan zona: se conservan las ISO existentes y no se ajustan sus segundos. El Discord enlazado quedó en «Opening Discord App.» sin acceso a anuncios. [Portada, reglas y premios](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [Discord](https://discord.gg/Z3qpEChkM)

El JSON incluye **cuatro eventos con novedades o correcciones**. Los overrides se usaron únicamente para seleccionar y ordenar, sin copiar sus valores al resultado. Solo se modifica una fecha con respaldo oficial: end de BlackPanda. No se proponen cambios de estado ni se afirma inscripción o clasificación del usuario.

## Revisados sin cambios

- `la-ctf-2027` — Portada, reglas visibles en la plataforma y formulario presencial leídos. La portada conserva el CTF online del 19–21/02 a las 18:00 PST, coincidente con start y end actualmente cargados. No se repite la corrección del fin ya incorporada hoy. La jornada presencial opcional del 20/02 figura 09:00–19:00 PST en portada y 09:00–18:00 tentativas en el formulario: esa discrepancia no altera el calendario del CTF online. El formulario permite asistir a quienes no son de UCLA. La plataforma todavía dice «The CTF is over.» y no identifica una convocatoria 2027 activa; no se trasladan sus condiciones de premios de una edición previa. Sin costo o cierre online publicados ni cambios confirmados respecto de la revisión anterior. [Portada y FAQ](https://lac.tf/) · [Plataforma](https://platform.lac.tf/) · [RSVP presencial](https://docs.google.com/forms/d/e/1FAIpQLScWJZBfxdA29utYGsJXkzRftokC4zVNKXIdqYWhhXRyGly_Gg/viewform)
- `nullorigin-ctf-qualifier-2027` — Portada y registro cargaron tras JavaScript. Mantienen el clasificatorio gratuito y mundial del 27/02 de 01:30 a 13:30 ART, equipos 1–4 y Argentina en el selector. La clasificación de diez equipos por cada una de seis regiones, Americas para Argentina y Discord oficial ya fueron incorporados en la revisión procesada del 12/12; no son novedades. El formulario sigue abierto, sin cierre publicado. Discord solo muestra invitación y exige cuenta para leer anuncios. No se repite la corrección del fin ya incorporada a data/events.json. [Evento y FAQ](https://cyberhx.com/events/beyond-the-earth) · [Registro](https://cyberhx.com/beyond-the-earth?registrationform) · [Clasificación](https://cyberhx.com/beyond-the-earth/grand-finale) · [Discord](https://discord.gg/T3jDBWvFxE)
- `pothloe-ctf-2026` — Portada y Discord público revisados. Conserva acceso online abierto, equipos sin límite, prohibición de IA y calendario 27–29/12 de 17:00 a 17:00 ART. Premios por anunciar solo para equipos presenciales en 40C3 y ubicación de la assembly pendiente, igual que en la revisión anterior. Discord identifica pothloe CFT, pero requiere cuenta para anuncios. Sin costo ni cierre de inscripción publicados; no se infiere gratuidad o cierre a partir de la apertura del CTF. [Portada](https://pothloe.cc/) · [Discord](https://discord.gg/5VuaVn6gz2)
- `bitsctf-2027` — Portada y About del organizador legibles; mantienen 05/02/2027 a las 06:30 UTC durante 48 horas, coincidente con los datos existentes. Sin registro, reglas completas ni Discord 2027 enlazados desde la portada. El sitio institucional tiene archivos anteriores y su sección de recursos muestra «Failed to load resources.», sin resolver los datos de esta edición. CTFtime conserva equipos sin límite, exclusión de autores y miembros centrales de BITSkrieg, scoring dinámico y peso futuro pendiente. Su aviso mantiene «Full rules, registration, and Discord link will be available on the official BITSCTF website.». Sin costo, apertura o cierre específicos confirmados; no se inventa fecha. [Portal](https://ctf.bitskrieg.in/) · [Organizador](https://bitskrieg.in/) · [CTFtime](https://ctftime.org/event/3533/)

```json
{
  "events": [
    {
      "id": "bsides-algiers-2026-ctf",
      "name": "BSides Algiers 2026 CTF",
      "start": "2026-12-17T19:00:00.000Z",
      "url": "https://bsides-registrations.shellmates.club/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "fee": "gratis",
      "eligibility": "CTF online desde cualquier país; presencial reservado a equipos argelinos según CTFtime · para vos: sí",
      "team_size": "hasta 5 integrantes",
      "prizes": "1.º: 5 teclados, 3 HTB Pro Labs, Certified Crimeware Defender y CRTP; 2.º: 5 auriculares, 4 HTB Pro Labs y CARTP; 3.º: 5 ratones y 5 HTB Pro Labs. Admisión de equipos online a premios sin aclarar.",
      "description": "Se encontró el portal específico de BSides Algiers 2026 a través de una publicación oficial de Shellmates en LinkedIn. Confirma participación online desde cualquier país, gratuidad y hasta cinco integrantes. El formulario y la FAQ aclaran que la inscripción del portal es solo presencial: cierra el 14/12/2026 a las 20:00 de Argel (19:00 UTC, 16:00 ART). Los jugadores online no deben completar ese formulario; no se asigna ese cierre a registration_deadline del CTF online ni se infiere otro. El reglamento prohíbe toda asistencia de IA, incluidos modelos locales, asistentes de programación, agentes y resultados generados por buscadores; permite herramientas y automatización tradicionales con las funciones de IA desactivadas. Prohíbe ayuda externa, colaboración entre equipos y ataques fuera de los retos. Puede requerir scripts, writeups o explicaciones; las sanciones incluyen descalificación, pérdida de premios y publicación de usuario/equipo por infracciones confirmadas. La agenda separa la jornada presencial del CTF: este último va del 17/12 a las 20:00 al 19/12 a las 08:00 de Argel (UTC+1), coincidente con las fechas existentes, que se conservan. Los premios Top 3 están publicados, pero no se aclara si los equipos online pueden recibirlos. El sitio raíz de Shellmates y su sitemap continúan pausados; el portal específico sí es legible."
    },
    {
      "id": "backdoorctf-2026",
      "name": "BackdoorCTF 2026",
      "start": "2026-12-19T12:00:00.000Z",
      "url": "https://backdoor.infoseciitr.in/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "prizes": "Dataflow Security patrocina premios Human-Led de pwn y rev: $125 cada uno; condiciones completas requieren login.",
      "description": "La portada oficial ya carga y confirma la edición 2026 de InfoSecIITR junto con exabite.ai. Publica dos divisiones: Open, con asistencia de LLM y seleccionada por defecto, y Human-Led, con uso limitado de LLM y elección al registrarse. El alcance exacto de la política de IA y el código de conducta requieren consultar /rules, que hoy redirige a login; no se atribuyen permisos adicionales. La portada prohíbe DoS y ataques a la infraestructura, explica creación o incorporación a equipos mediante invitación y publica patrocinadores y dos premios de Dataflow Security. /prizes también requiere login y /register devuelve HTTP 404 con una página de error; por ello no se confirman costo, cierre, tamaño máximo ni elegibilidad. El Discord oficial actual es https://discord.gg/TFJRFCuE83; su invitación identifica BackdoorCTF, pero leer anuncios requiere cuenta. Se reemplaza la URL de CTFtime por la oficial y se agrega su verificación. Se conserva start de data/events.json y no se propone cambio de fechas a partir de una cuenta regresiva."
    },
    {
      "id": "blackpanda-labs-ctf-2026",
      "name": "BlackPanda Labs CTF 2026",
      "start": "2026-12-20T08:30:00.000Z",
      "url": "https://blackpandalabs.in/events/blackpanda-labs-ctf-2026",
      "verified_by": [
        "oficial"
      ],
      "end": "2026-12-20T14:30:00Z",
      "description": "Se corrige end, que volvió a quedar idéntico a start en data/events.json. La ficha oficial de CTF7 publica 20/12/2026 de 14:00 a 20:00 IST, expresamente 08:30 a 14:30 UTC; el calendario enlazado coincide. Se conserva start y se establece end a las 14:30 UTC (11:30 ART), seis horas de competencia. La portada del organizador y el portal dedicado enlazado mantienen acceso mundial gratuito, juego individual o equipos de hasta cuatro y obligación de seguir Instagram oficial y unirse al WhatsApp. La ficha sigue indicando cierre el 15/12/2026, sin hora ni zona: no se inventa registration_deadline. El registro de CTF7 requiere sesión. No se presentan esas condiciones ya verificadas como novedades ni se afirma cumplimiento o admisión del usuario; tampoco se alteran premios sin confirmación nueva."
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
      "prizes": "Puestos 1.º–5.º: dominios .xyz, suscripciones SkillBit y licencias Campfire Security Hacker Club; vouchers kMAPTA/kWAPTA según puesto. Certificados Top 10 y Top 50.",
      "description": "La portada amplió los premios: además de 5/4/3/2/1 dominios .xyz para los puestos 1.º–5.º, anuncia dos suscripciones SkillBit por puesto de 12/9/6/3/1 meses respectivamente; 3/3/2/1/1 licencias Campfire Security Hacker Club de 12 meses; un voucher kMAPTA y otro kWAPTA para el primero, kMAPTA para segundo y cuarto, y kWAPTA para tercero y quinto. Publica certificados de logro Top 10 y Top 50. El reglamento ahora explicita prohibición de resoluciones totalmente autónomas, una persona por cuenta, una cuenta por persona y pertenencia a un solo equipo; también prohíbe compartir flags, atacar infraestructura y lenguaje ofensivo. No se deduce una prohibición general de toda asistencia de IA de la regla sobre autonomía. El registro público no informa costo, cierre ni restricciones precisas de elegibilidad. El Discord enlazado es https://discord.gg/Z3qpEChkM; la navegación terminó en Opening Discord App y no permitió leer canales públicos. Las fechas visibles siguen sin zona rotulada; se preserva start de data/events.json y no se propone modificar el fin ni sus segundos."
    }
  ]
}
```

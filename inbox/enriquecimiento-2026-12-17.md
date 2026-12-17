# CTF Deep Check — 2026-12-17

Usé un navegador real con JavaScript y pude leer **los 8 sitios oficiales seleccionados**. Synchrony cargó completo hoy; Entropy permitió acceder a su convocatoria y reglas, inaccesibles durante la carga diaria. Se revisaron ocho eventos ya presentes en data/events.json: **tres con datos nuevos o precisados y cinco sin cambios**. No se enviaron formularios, crearon cuentas ni se realizaron inscripciones.

La rotación dejó **14 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. Los próximos retornos empatan: `idkthectf-2026` y `questcon-ctf-2027`, el **17/12/2026 a las 12:09:55 ART**, al cumplirse un día desde su última revisión con novedades. Ese horario es posterior al corte de selección, fijado el **17/12/2026 a las 11:58:12 ART**; no se recalculó la cola durante la investigación. Para los restantes se calculó el mínimo entre fin de pausa y entrada del inicio o cierre efectivo en los próximos siete días. La revisión más reciente reemplaza cualquier pausa anterior sin cambios.

Había seis habilitados: Advent of Cyber y Entropy, sin revisión procesada anterior, y BSides, Backdoor, Synchrony y BlackPanda por comienzo en los próximos siete días. Se completó con `ehax-ctf-2027` (revisión del 12/12) y `pothloe-ctf-2026` (13/12), los pausados revisados hace más tiempo y fuera de las últimas 24 horas; a igual revisión se conservó el orden de inicio. Todos carecen de estado en status.json. Se usaron fechas y disponibilidad de registration_deadline efectivas con overrides para selección, prioridad y excepciones. No hubo exclusiones adicionales por el máximo.

Orden final: `tryhackme-advent-of-cyber-2026`, `bsides-algiers-2026-ctf`, `backdoorctf-2026`, `synchrony-infosec-university-hackathon-2026`, `blackpanda-labs-ctf-2026`, `entropy-ctf-2027`, `ehax-ctf-2027`, `pothloe-ctf-2026`. No se buscaron eventos nuevos.

- **Advent of Cyber:** se precisa la descripción de premios: los términos hablan de clasificación por rooms completadas y desempate por calidad/actividad, aunque denominan Giveaway a la promoción. Hay un premio máximo por participante, premios no canjeables por efectivo y condiciones de envío internacional. El catálogo confirma tres entradas DEF CON y 150 certificaciones, además de hardware y suscripciones. Se conservan las fechas de la ventana de participación ya cargadas; el fin no se convierte en cierre de creación de cuentas. [Convocatoria y catálogo interactivo](https://tryhackme.com/adventofcyber26) · [Términos oficiales](https://help.tryhackme.com/en/articles/18629256-advent-of-cyber-2026-terms-and-conditions)
- **Backdoor:** se documentan precisiones no recogidas en la descripción actual: los resúmenes automáticos de IA no infringen Human-Led si se ignoran, pero interactuar con ellos sobre un reto está prohibido; también se detalla la auditoría por Discord y conservación de pruebas. No se atribuye una fecha de modificación que el sitio no publica. El formulario sigue sin resolver costo, cierre ni máximo general. [Reglas](https://backdoor.infoseciitr.in/rules) · [Registro](https://backdoor.infoseciitr.in/register)
- **Entropy:** se reemplaza CTFtime por el portal oficial ahora legible y se confirma máximo de cuatro integrantes, junto con reglas de equipo, alcance, publicación de writeups y desempate. No hay cierre, costo ni elegibilidad geográfica precisa publicados. El registro de cuenta es público; unirse requiere login. El Telegram enlazado devolvió Site Unavailable; el reporte de navegación confirmó HTTP 403, sin evidencia de bloqueo por bots. CTFtime mantiene peso futuro pendiente. [Convocatoria](https://ctf.rarebytehub.com/events/entropy) · [Reglas y premios](https://ctf.rarebytehub.com/events/entropy/rules) · [Registro](https://ctf.rarebytehub.com/register) · [Telegram no accesible](https://t.me/rarebytehub) · [CTFtime](https://ctftime.org/event/3544)

No se confirmaron cambios de fechas. Se conservan exactamente los start de data/events.json y no se propone modificar end. Los overrides se usaron únicamente para selección y orden; no se copiaron al JSON. Se omiten campos sin respaldo oficial. Esta revisión no acredita inscripción, verificación de cuenta ni admisión del usuario.

## Revisados sin cambios

- `bsides-algiers-2026-ctf` — Portada, agenda, FAQ y reglas mantienen el CTF del 17/12 a las 16:00 ART al 19/12 a las 04:00 ART, gratuito, online desde cualquier país, equipos de hasta cinco y prohibición de toda asistencia de IA. La FAQ sigue aclarando que el formulario es solo presencial; online se accede directamente sin ese formulario. El cierre presencial ya documentado no se asigna al CTF online. Sin nuevo cierre online ni aclaración sobre admisión de equipos online a premios. [Portada y FAQ](https://bsides-registrations.shellmates.club/) · [Reglas](https://bsides-registrations.shellmates.club/rules)
- `synchrony-infosec-university-hackathon-2026` — La convocatoria, reglas y preguntas frecuentes cargaron en navegador, a diferencia de ayer. La recuperación no aporta cambios de condiciones: individual, estudiantes de diploma/grado/posgrado de India; clasificatorio de seis horas el 20/12 y final de 24 horas el 03/01. El oficial mantiene cierre 18/12 a las 15:00 sin zona rotulada; no se reemplaza el ISO existente por una conversión supuesta. No publica costo ni horas exactas de las rondas. No se modifica end a partir de su duración ni se interpreta como evento continuo. La exclusión del perfil argentino ya figura en la carga. [Convocatoria, reglas y FAQ](https://syfinfosechackathon.org/)
- `blackpanda-labs-ctf-2026` — Organizador, ficha anfitriona, portal dedicado y registro mantienen la contradicción ya documentada: el campo Registration dice «Closed» mientras las descripciones dicen «Registrations are open.». El registro requiere login y muestra hCaptcha; no se avanzó ni puede confirmarse públicamente si acepta altas. No se inventa fecha de cierre. Continúan 20/12 de 05:30 a 11:30 ART, gratis, mundial, individual o hasta cuatro integrantes, con Instagram y WhatsApp obligatorios. Sin novedades verificables. [Organizador](https://blackpandalabs.in/events/blackpanda-labs-ctf-2026) · [Ficha](https://ctf7.com/events/blackpanda-labs-ctf-2026/) · [Portal](https://ctfbpl.ctf7.com/) · [Registro](https://ctf7.com/console/events/blackpanda-labs-ctf-2026/register/)
- `ehax-ctf-2027` — Portada y reglamento mantienen 27/02 a las 03:30 ART hasta 28/02 a las 15:29 ART, sin límite de integrantes y un equipo por jugador. Siguen las restricciones ya registradas de colaboración, ataques fuera de retos, escaneo intensivo, fuerza bruta y publicación de writeups. Continúa «Coming soon» sin formulario, costo, cierre ni elegibilidad precisa; premios «The prize pool will be announced soon. Join the Discord to hear first.». No se confunde ese anuncio de premios con apertura de inscripción. Discord solo expone invitación y exige cuenta para leer anuncios, todavía titulado EHAX CTF '26. El enlace de CTFtime de la portada es de 2026 y no se usa para verificar esta edición. [Portada y reglas](https://ctf.ehax.in/) · [Discord](https://discord.gg/ESC9kx4dMJ)
- `pothloe-ctf-2026` — Portada conserva 27–29/12 de 17:00 a 17:00 ART, online abierto a todos, equipos de cualquier tamaño y sin IA. Premios «TBA (only for onsite teams)» y ubicación de assembly «TBD», condiciones ya documentadas. Sin costo ni cierre publicados. Discord identifica pothloe CFT, pero exige cuenta para leer anuncios. Sin datos nuevos para incorporar. [Portada](https://pothloe.cc/) · [Discord](https://discord.gg/5VuaVn6gz2)

```json
{
  "events": [
    {
      "id": "tryhackme-advent-of-cyber-2026",
      "name": "TryHackMe Advent of Cyber 2026",
      "start": "2026-12-01T00:00:00.000Z",
      "url": "https://tryhackme.com/adventofcyber26",
      "verified_by": [
        "oficial"
      ],
      "prizes": "Más de USD 200.000 anunciados: hardware, suscripciones, gift cards, 150 certificaciones y 3 entradas DEF CON; un premio máximo por participante. Premios no canjeables por efectivo.",
      "description": "Se precisan condiciones no recogidas en la carga diaria: aunque se denomina Giveaway, los términos indican que los premios se asignan según cantidad de rooms completadas; los empates se resuelven por calidad de entregas y participación extracurricular, por lo que no se describe como un sorteo puramente aleatorio. Cada room correcta cuenta como entrada, con una sola cuenta y un premio máximo por participante. El catálogo público incluye tres entradas DEF CON, 150 certificaciones, hardware, suscripciones y gift cards; su valor anunciado no es efectivo garantizado. Premios no transferibles ni canjeables por dinero. Envío y manejo de swag se pagan aparte; si Goody no entrega en la residencia del ganador, los términos prevén gift card equivalente, sin garantizar entrega física en Argentina. Ganadores finalizados el 12/01/2027, contacto por correo hasta el 19/01 y reclamo hasta el 05/02/2027 a las 23:59 GMT. Se conservan exactamente las fechas existentes de la ventana de participación hasta el 31/12 a las 23:59 GMT; no se usa ese fin como cierre de creación de cuentas. Las rooms diarias van del 1 al 24/12 a las 16:00 GMT. La actividad es gratuita y requiere cuenta para jugar. No se afirma inscripción, verificación de cuenta ni derecho del usuario a un premio."
    },
    {
      "id": "backdoorctf-2026",
      "name": "BackdoorCTF 2026",
      "start": "2026-12-19T12:00:00.000Z",
      "url": "https://backdoor.infoseciitr.in/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "description": "Se documentan precisiones de la política Human-Led no recogidas en la descripción actual: los resúmenes automáticos de IA de buscadores o navegadores no infringen la regla si se ignoran; interactuar o continuar conversaciones con ellos sobre un reto está prohibido. También se prohíbe resumir un reto a un LLM para que lo resuelva o guíe la solución. La verificación requiere un gist secreto/no listado o enlace privado de writeup dentro de los 30 minutos de resolver; conservar scripts, notas e imágenes hasta resultados finales. Ante un aviso de auditoría por Discord, abrir ticket dentro de 30 minutos; incumplimientos pueden trasladar el equipo a Open. Se mantienen Open con agentes permitidos y responsabilidad del equipo, Human-Led opt-in para todo el equipo y cambio solo de Human-Led a Open. Son precisiones verificadas en el reglamento vigente, sin atribuirles una fecha de modificación que el sitio no publica. El registro público sigue sin costo, cierre ni máximo general de integrantes publicados. Se conserva el start existente; no se propone cambio de end ni se extiende el límite IITR al resto."
    },
    {
      "id": "entropy-ctf-2027",
      "name": "Entropy CTF 2027",
      "start": "2027-01-16T12:00:00.000Z",
      "url": "https://ctf.rarebytehub.com/events/entropy",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "team_size": "hasta 4 integrantes; un solo equipo por persona",
      "ctftime_rated": null,
      "description": "El portal oficial, inaccesible durante la carga diaria, ahora pudo leerse en navegador con JavaScript. Overview y Rules & Prizes confirman 16–17/01/2027 de 12:00 a 12:00 UTC, coincidente con las fechas existentes, sin modificarlas. Las reglas fijan máximo de cuatro integrantes por equipo, un solo equipo y una cuenta por persona. Desempate por quien llegó primero al puntaje; prohibido compartir flags o pistas fuera del equipo, colaborar entre equipos, forzar envíos de flags o publicar writeups antes del fin. Solo se atacan los objetivos de los retos: no DoS/DDoS ni ataques a plataforma; reportar bugs al organizador sin explotarlos. Premios por anunciar. No se publican cierre de inscripción, costo ni admisión geográfica precisa. Register lleva al alta de Rare Byte Hub con correo y contraseña; unirse al evento requiere login. El Telegram oficial enlazado no pudo abrirse: Site Unavailable, HTTP 403 en el navegador; no se accedió a anuncios. CTFtime mantiene Future weight: to be determined, por lo que ctftime_rated queda null."
    }
  ]
}
```

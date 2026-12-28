# CTF Deep Check — 2026-12-28

Usé un navegador real con JavaScript y pude leer **7 de los 8 sitios oficiales principales**, además de reglas, FAQ y formularios públicos. KnightCTF quedó en verificación de Cloudflare; su ficha de CTFtime sí cargó en el navegador como última alternativa. Se revisaron ocho eventos existentes: **tres con novedades y cinco sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **11 eventos finalmente fuera de la cola**, después de excepciones y relleno. Al corte, el próximo retorno era `pothloe-ctf-2026`, el **28/12/2026 a las 12:01:32 ART**, por cumplirse un día desde su revisión con novedades; `secosys-ctf-2027` vuelve a la misma hora. Es anterior a sus excepciones futuras. Esa hora transcurrió durante la investigación. Corte fijo de selección: **28/12/2026 a las 11:57:41 ART**. Se consultaron los 65 informes procesados y sus commits de creación; se tomó la revisión más reciente de cada evento y las novedades sustituyeron cualquier pausa anterior sin cambios.

Había 31 candidatos: 20 habilitados y 11 pausados. Se eligieron los primeros ocho por prioridad e inicio efectivo; no fue necesario relleno. Los otros doce habilitados quedaron fuera por el máximo, no por rotación. Todos los seleccionados carecen de estado. The Final Exploit cumple la excepción por inicio en los próximos siete días; GaianSpace por inicio y cierre. Los comienzos pasados no se contaron como excepción futura. Algunos pausados terminarían antes de completar su pausa con las fechas actuales y no serían elegibles después sin cambio oficial de calendario.

Orden final: `the-final-exploit-ctf-2026-quals`, `gaian-space-perihelion-ctf-2027`, `frontier-security-hackathon-2027`, `entropy-ctf-2027`, `whoami-labs-electro-station-ctf-2026`, `dead-noctis-ctf-2027-quals`, `knightctf-2027`, `lnmhacks-9-ctf-2027`.

**Novedades confirmadas**

- `entropy-ctf-2027` — Rules & Prizes reemplaza los premios pendientes por vouchers TrainSec de USD 250/150/100, CyberDefenders Pro de 3/2/1 meses, exámenes de Knight Squad Academy y Caido por integrante. Se incorporan los detalles y condiciones de distribución y vigencia. Siguen sin publicarse cierre, costo y admisión geográfica precisa. [Evento](https://ctf.rarebytehub.com/events/entropy) · [Reglas y premios](https://ctf.rarebytehub.com/events/entropy/rules) · [Registro general](https://ctf.rarebytehub.com/register)
- `dead-noctis-ctf-2027-quals` — La convocatoria publicada por KL University detalla INR 50.000/30.000/20.000 para los tres primeros del evento completo, con certificados y reconocimientos First Blood y Best Write-Up. No se atribuye el fondo exclusivamente a la clasificatoria. Fechas, cierre y restricciones permanecen iguales; la exclusión por país y edad ya estaba registrada. [Convocatoria oficial y premios](https://api.unstop.com/hackathons/dead-noctis-ctf-koneru-lakshmaiah-education-foundation-kl-university-guntur-1866684)
- `lnmhacks-9-ctf-2027` — Portada y FAQ añaden una suscripción de n8n por un mes para los primeros 500 participantes del CTF. Se mantienen CRTP y vouchers para el podio, modalidad mundial online y equipos de uno o dos. El registro DoraHacks y la selección por perfiles corresponden al hackathon presencial: no se presentan como inscripción confirmada al CTF ni como cierre de este. [Portada, sección CTF 4.O](https://www.lnmhacks.com/#ctf) · [FAQ](https://www.lnmhacks.com/faq)

Solo se investigaron eventos presentes en data/events.json. Se conservan exactamente sus id, name y start; no se propone modificar end ni registration_deadline. Los overrides se usaron solo para selección, prioridad, orden, rotación y excepciones, incluida la disponibilidad del cierre; no se copiaron al JSON. No se afirma inscripción ni clasificación del usuario.

## Revisados sin cambios

- `the-final-exploit-ctf-2026-quals` — Portada, reglas y registro mantienen 29/12 a las 12:00 UTC, 48 horas, máximo cuatro, 70 finalistas y las divisiones y verificaciones ya registradas. El formulario incluye Argentina, pero no publica cierre independiente. La gratuidad de la clasificatoria y los premios genéricos ya fueron incorporados por la carga diaria de hoy; no se duplican como novedades. No surgió un nuevo dato de inscripción. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro](https://ctf.voidteamjo.com/register)
- `gaian-space-perihelion-ctf-2027` — Portada, Rules y Sign Up mantienen 02–03/01 de 18:00 a 18:00 UTC, cierre 30/12 a las 18:00 UTC, uno a tres integrantes, registro individual y formación del equipo en el scoreboard. Se mantienen alcance mundial sujeto a leyes locales, 18 años o consentimiento parental, herramientas permitidas y premios SATS ya cargados. Argentina figura en el selector. No se publica costo; el formulario sin pago no basta para inferir gratuidad. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Registro](https://gaian.space/ctf/signup/)
- `frontier-security-hackathon-2027` — Luma carga la convocatoria completa, reglas y agenda; Register abre un formulario público de nombre y correo con opción de recibir novedades. Sin precio ni cierre de inscripción explícitos, tampoco confirmación de pagos de premios desde Argentina. Se mantienen 1–4, 18+, alcance mundial salvo países donde no sea legal pagar premios, proyecto nuevo, repositorio público MIT/Apache-2.0 y cronograma existente. No se infiere gratuidad por ausencia de un campo de pago. [Convocatoria y formulario](https://luma.com/jdrcdows) · [Discord enlazado por el organizador](https://discord.gg/S94c3VQDBP)
- `whoami-labs-electro-station-ctf-2026` — Briefing y reglamento completos mantienen 16/01 a las 08:00 de Colombia hasta 17/01 a las 23:59, 40 retos, 150 plazas y equipos de uno a tres. Reglas de puntos fijos, pistas, desempate, Docker local e IA sin cambios. Crear cuenta confirma acceso general gratuito y mayoría de edad, ya conocidos; la gestión del escuadrón y el arena requieren sesión. No se publica cierre específico de inscripción ni una condición de costo de temporada distinta de la ya registrada. El cierre del arena no se usa como registration_deadline. [Temporada y reglas](https://whoami-labs.com/ctf/temporada/2026-2) · [Registro general](https://whoami-labs.com/register)
- `knightctf-2027` — El sitio oficial y su sitemap permanecen en “Performing security verification” de Cloudflare tras cargar y recargar; no fue posible leer Rules o Registration. La lectura textual alternativa tampoco pudo acceder. La web del organizador ofrece información general de KnightCTF sin requisitos específicos de 2027. X no fue accesible y la búsqueda en redes no aportó un anuncio oficial verificable; Discord muestra la invitación de KS HackZone y exige cuenta para leer canales. Finalmente CTFtime sí cargó en navegador: mantiene 20–21/01 a las 15:00 UTC, premios “TBA” y “Future weight: to be determined”. Sin cierre, costo ni tamaño verificables de la edición 2027; no se trasladan reglas de otras ediciones ni se marca verificación oficial por leer solo el control de seguridad. [Sitio oficial intentado](https://2027.knightctf.com/) · [Sitemap intentado](https://2027.knightctf.com/sitemap.xml) · [Organizador](https://knightsquad.org/ctf.html) · [X](https://x.com/kn16h75qu4d) · [Discord](https://discord.gg/nuqDnJQJGy) · [CTFtime](https://ctftime.org/event/3562)

```json
{
  "events": [
    {
      "id": "entropy-ctf-2027",
      "name": "Entropy CTF 2027",
      "start": "2027-01-16T12:00:00.000Z",
      "url": "https://ctf.rarebytehub.com/events/entropy",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "prizes": "1.º: voucher TrainSec USD 250, CyberDefenders Pro 3 meses, 2 kWAPTA + 2 kMAPTA y Caido 3 meses por integrante; 2.º: USD 150, Pro 2 meses, 1 kWAPTA + 2 kMAPTA y Caido 2 meses; 3.º: USD 100, Pro 1 mes, 1 kMAPTA y Caido 1 mes.",
      "description": "Rules & Prizes ya publica premios concretos, reemplazando el anuncio pendiente: TrainSec, CyberDefenders Pro, exámenes de Knight Squad Academy y licencias Caido para los tres primeros puestos. Caido se entrega a cada integrante; los demás premios corresponden al equipo completo y su líder decide la distribución. Los vouchers TrainSec duran seis meses y los de Knight Squad Academy dos meses; nombres y correos de ganadores se comparten con patrocinadores para la entrega. Se mantienen 16–17/01/2027 de 12:00 a 12:00 UTC, máximo cuatro integrantes, una cuenta y un equipo por persona y las reglas de juego limpio. El registro redirige al alta general de Rare Byte Hub y unirse exige login; no se publican costo, cierre exacto de inscripción ni elegibilidad geográfica precisa. No se enviaron formularios."
    },
    {
      "id": "dead-noctis-ctf-2027-quals",
      "name": "DEAD NOCTIS CTF 2027 — Online Qualifier",
      "start": "2027-01-17T03:30:00.000Z",
      "url": "https://api.unstop.com/hackathons/dead-noctis-ctf-koneru-lakshmaiah-education-foundation-kl-university-guntur-1866684",
      "verified_by": [
        "oficial"
      ],
      "prizes": "Evento completo: INR 100.000; 1.º 50.000, 2.º 30.000 y 3.º 20.000, con certificados. First Blood y Best Write-Up: certificados; participación: certificado.",
      "description": "La convocatoria oficial de KL University en Unstop detalla el reparto del fondo del evento completo: INR 50.000, 30.000 y 20.000 para los tres primeros puestos; certificados para First Blood, Best Write-Up y participación. No se atribuye ese dinero exclusivamente a la clasificatoria online. Se mantienen la clasificatoria del 17/01/2027 de 09:00 a 21:00 IST y el cierre de registro del 15/01 a las 23:59 IST. Los 50 finalistas se seleccionan por ranking y evaluación de writeups; su anuncio figura el 18/01 y la final presencial en KL University el 30–31/01. La convocatoria conserva equipos de India, estudiantes de grado/ingeniería y edad 16–27; no cambió la exclusión del perfil del usuario. Se conservan las fechas y requisitos ya cargados."
    },
    {
      "id": "lnmhacks-9-ctf-2027",
      "name": "LNMHacks 9.0: CTF 4.O",
      "start": "2027-01-22T06:30:00.000Z",
      "url": "https://www.lnmhacks.com/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "prizes": "1.º: certificación CRTP; 2.º y 3.º: vouchers de certificación/formación. Los primeros 500 participantes del CTF reciben una suscripción de n8n por un mes.",
      "description": "La sección específica de CTF 4.O y la FAQ oficial agregan suscripciones de n8n de un mes para los primeros 500 participantes del CTF, además de CRTP para el primer puesto y vouchers para segundo y tercero. La portada y FAQ mantienen 48 horas online del 22 al 24/01/2027, acceso mundial y equipos de uno o dos; no se trasladan al CTF la selección por perfiles en DoraHacks, el tamaño 1–4 ni los USD 15.000+ del hackathon presencial. La FAQ conserva una cuenta y un equipo por participante, prohibición de compartir flags/writeups durante el evento y ataques limitados a objetivos autorizados. No se encuentra un cierre de inscripción específico del CTF. Se conservan start y end existentes; esta revisión no aporta un horario oficial distinto que justifique modificarlos."
    }
  ]
}
```

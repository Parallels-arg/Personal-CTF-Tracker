# CTF Deep Check — 2026-12-15

Usé un navegador real con JavaScript y pude leer **los 8 sitios oficiales seleccionados**. UofT sigue mostrando la edición 2026 terminada y ASIS el clasificatorio de agosto, sin confirmar sus respectivas convocatorias pendientes. También leí reglas, FAQ, formularios, portales dedicados, invitaciones de Discord y tres fichas individuales existentes de CTFtime. No hubo portadas inaccesibles que exigieran fallback textual o sitemap. Los canales de Discord y el registro de CTF7 requieren cuenta; no se ingresó a cuentas, se crearon registros ni se enviaron formularios.

La rotación dejó **12 eventos finalmente fuera de la cola**, tras aplicar excepciones y relleno. El próximo en volver es `gaian-space-perihelion-ctf-2027`, el **2026-12-19 a las 12:01:41 ART**, por fin de pausa, anterior a su entrada por la excepción de próximos siete días. Whoami-Labs, Questcon y EHAX retornan al mismo instante. Cola fijada el **15/12/2026 a las 11:56:08 ART**. Se tomó la revisión procesada más reciente de cada evento y se comparó fin de pausa con inicio o cierre efectivos menos siete días; una revisión con novedades reemplazó cualquier pausa anterior.

Había **cinco candidatos habilitados**: BSides, Backdoor, Synchrony, BlackPanda e idktheCTF. Los cuatro primeros entraron por inicio en los próximos siete días; para idktheCTF ya había transcurrido un día desde su última revisión con novedades. Se completó hasta ocho con `uoftctf-2027` y `undutmaning-2027` (última revisión 11/12), seguidos por `asis-ctf-finals-2026` (12/12), los candidatos pausados revisados hace más tiempo y fuera de las últimas 24 horas. A igual revisión se conservó el orden de inicio. Todos los seleccionados carecen de estado en status.json.

Orden final: `bsides-algiers-2026-ctf`, `backdoorctf-2026`, `synchrony-infosec-university-hackathon-2026`, `blackpanda-labs-ctf-2026`, `idkthectf-2026`, `uoftctf-2027`, `undutmaning-2027`, `asis-ctf-finals-2026`. Solo se investigaron eventos existentes en data/events.json.

**idktheCTF: premios ampliados y política de autonomía más precisa.** Agregó White Knight Labs para los tres primeros y dos suscripciones Scrimba Pro de doce meses para cada puesto del primero al quinto. Anuncia más de $7.400 de valor comercial confirmado, con más premios pendientes. El reglamento ahora permite expresamente asistencia de IA con dirección humana y comprensión del resultado, y prohíbe que IA, herramientas de ejecución simbólica, fuzzers o scripts resuelvan retos, recuperen o envíen flags de forma independiente. La descripción del JSON detalla las incorporaciones de premios. Registro público sin costo, cierre o restricciones precisas de elegibilidad publicados. Se recuperan URL y verificación oficiales reemplazadas por CTFtime en la carga actual. [Portada, reglas y premios](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [Discord](https://discord.gg/Z3qpEChkM)

**BlackPanda: estado de inscripción contradictorio.** La ficha CTF7 cambió su campo Registration a **«Closed»**, frente al cierre sin hora del 15/12 que mostraba antes. Sin embargo, la descripción todavía conserva «Registrations are open.» tanto en esa ficha como en el portal dedicado. El registro enlazado por el organizador exige login. Se registra lo observado sin dar por resuelta esa contradicción ni inventar un instante ISO de cierre. Se mantienen 20/12 de 05:30 a 11:30 ART, gratuidad, participación mundial individual o hasta cuatro integrantes y acciones obligatorias de comunidad. No se afirma que el usuario esté admitido ni que haya completado esas acciones. [Organizador](https://blackpandalabs.in/events/blackpanda-labs-ctf-2026) · [Ficha CTF7](https://ctf7.com/events/blackpanda-labs-ctf-2026/) · [Portal dedicado](https://ctfbpl.ctf7.com/) · [Registro con login](https://ctf7.com/console/events/blackpanda-labs-ctf-2026/register/)

**BSides y Backdoor: restitución de verificación oficial.** La carga actual volvió a quitar «oficial» de verified_by. Se restituye con lecturas nuevas; las condiciones no cambiaron desde el 14/12. BSides mantiene prohibición total de asistencia de IA y formulario exclusivamente presencial, cuyo cierre anunciado del 14/12 a las 16:00 ART no corresponde al jugador online. Backdoor mantiene Open con agentes permitidos y Human-Led con writeup secreto/no listado dentro de 30 minutos de cada resolución, auditoría y cambio irreversible a Open. Las páginas de reglas, premios y registro de Backdoor continúan públicas; siguen sin costo, cierre, máximo de integrantes o elegibilidad precisos. No se presentan estas condiciones como nuevas. [BSides y FAQ](https://bsides-registrations.shellmates.club/) · [Reglas BSides](https://bsides-registrations.shellmates.club/rules) · [Backdoor](https://backdoor.infoseciitr.in/) · [Reglas](https://backdoor.infoseciitr.in/rules) · [Premios](https://backdoor.infoseciitr.in/prizes) · [Registro](https://backdoor.infoseciitr.in/register)

El JSON incluye **cuatro eventos con novedades o correcciones**. No se proponen cambios de fechas: se conservan los valores de data/events.json. Los overrides se usaron exclusivamente para seleccionar y ordenar, sin copiar sus valores al resultado. No se modifican estados ni se afirma inscripción, admisión o clasificación del usuario.

## Revisados sin cambios

- `synchrony-infosec-university-hackathon-2026` — Portada, reglas, condiciones y Discord público revisados. Continúa individual y restringido a estudiantes de India; la exclusión del perfil universitario argentino ya está cargada y no se presenta como novedad. El oficial mantiene registro hasta el 18/12 a las 15:00 sin zona rotulada allí; no se sustituye el ISO existente por una conversión supuesta. Clasificatorio de seis horas el 20/12 y final de 24 horas el 03/01 sin horarios precisos: no se inventa end a partir de la duración ni se interpreta como evento continuo. No se publica costo. Discord identifica la edición, pero leer anuncios requiere cuenta. [Convocatoria, reglas y FAQ](https://syfinfosechackathon.org/) · [Discord](https://discord.gg/SKKCkg2sN)
- `uoftctf-2027` — Portada, reglas y FAQ siguen tituladas UofTCTF 2026 y anuncian que terminó. No se atribuyen a 2027 su tamaño de equipo, divisiones, premios, formulario o condiciones anteriores. El Discord enlazado desde el sitio identifica UofTCTF 2027, pero solo permite ver la invitación sin cuenta; ese cambio de título no confirma condiciones de participación. La ficha individual de CTFtime conserva 09–11/01/2027 a las 00:00 UTC (08–10/01 a las 21:00 ART), peso futuro pendiente y premios por anunciar. Sin costo, cierre, tamaño de equipo o elegibilidad específica 2027 oficialmente confirmados. [Sitio, reglas y FAQ anteriores](https://ctf.uoftctf.org/) · [Discord enlazado por el sitio](https://discord.gg/3nXenuWa5T) · [CTFtime](https://ctftime.org/event/3508/)
- `undutmaning-2027` — Portada, reglas, información, comunidad y encuentro físico leídos. Se conserva el anuncio oficial del 19/03/2027 sin hora, frente al 20/03 de 11:00 a 19:00 UTC (08:00–16:00 ART) publicado en CTFtime; sigue faltando un horario oficial completo que resuelva la discrepancia. Las reglas generales permiten juego individual o equipos sin límite y mantienen restricciones de ataques y de compartir flags o soluciones entre equipos. El encuentro físico y su registro cerrado siguen fechados el 22/04/2026; no se trasladan a 2027. Sin costo, cierre o confirmación geográfica de admisión desde Argentina. La página de comunidad ofrece Discord embebido, sin anuncio adicional legible de condiciones 2027. [Portada](https://undutmaning.se/) · [Reglas](https://undutmaning.se/rules) · [Información](https://undutmaning.se/info) · [Comunidad](https://undutmaning.se/community) · [Encuentro anterior](https://undutmaning.se/event) · [CTFtime](https://ctftime.org/event/3481)
- `asis-ctf-finals-2026` — Portada y reglas siguen identificadas como ASIS CTF Quals 2026 de agosto. Su tamaño máximo de cuatro y «Registration will be open until the end of the game.» no se atribuyen a la final de diciembre. La FAQ describe Tech Olympics, con clasificatorio en septiembre y final presencial en Irán en octubre; no resuelve los requisitos de acceso de este evento. Discord muestra invitación ASIS CTF y requiere cuenta para anuncios. CTFtime conserva final online del 27–28/12 de 14:00 a 14:00 UTC (11:00 ART), premios y peso futuro pendientes. Sin costo, cierre, tamaño o clasificación previa oficialmente confirmados para esta final. [Portada anterior](https://asisctf.com/) · [Reglas](https://asisctf.com/rules) · [FAQ de otra convocatoria](https://asisctf.com/faq) · [Discord](https://discord.gg/Dk5jB8v38M) · [CTFtime](https://ctftime.org/event/3062/)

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
      "description": "Se restituye oficial en verified_by, eliminado en la carga actual aunque la URL del portal específico se conserva. No hay novedades de condiciones respecto del 14/12. La nueva lectura de portada, agenda, FAQ y reglas confirma el CTF online del 17/12/2026 a las 20:00 al 19/12 a las 08:00 de Argel (UTC+1), coincidente con start y end existentes, que no se modifican. Continúan acceso online desde cualquier país, gratuidad, hasta cinco integrantes y prohibición de toda asistencia de IA. La FAQ aclara que el formulario del portal es exclusivamente presencial; su cierre anunciado del 14/12 a las 20:00 de Argel no se asigna al CTF online. Sin cierre online publicado ni elegibilidad online a premios aclarada. No se afirma inscripción del usuario."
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
      "description": "Se restituye la verificación oficial quitada en la carga actual. La portada, el reglamento, los premios y el registro siguen siendo públicos y mantienen las condiciones verificadas el 14/12: Open permite LLM y agentes bajo responsabilidad del equipo; Human-Led limita su uso y prohíbe entregar materiales del reto a un LLM o activar autocompletado de IA en esos archivos. Human-Led exige un writeup secreto/no listado en 30 minutos de cada resolución y abrir ticket en 30 minutos de un aviso de auditoría; el cambio a Open es irreversible. Se mantienen los premios Top 6 de ambas divisiones y los $125 Human-Led por primer equipo que complete toda la categoría pwn o rev. No se presentan estas reglas o premios como nuevos. El registro sigue sin publicar costo, cierre, máximo de integrantes o elegibilidad precisa. Se conservan las fechas de data/events.json: la cuenta regresiva no se usa para cambiarlas."
    },
    {
      "id": "blackpanda-labs-ctf-2026",
      "name": "BlackPanda Labs CTF 2026",
      "start": "2026-12-20T08:30:00.000Z",
      "url": "https://blackpandalabs.in/events/blackpanda-labs-ctf-2026",
      "verified_by": [
        "oficial"
      ],
      "description": "Cambio observado el 15/12/2026: el campo estructurado Registration de la ficha oficial CTF7 pasó de Open until 15 Dec 2026 a Closed, mientras el texto descriptivo de esa misma ficha y el portal dedicado todavía dicen Registrations are open. Se documenta la contradicción entre estado y texto sin dar por resuelto el acceso ni inventar la hora o zona de cierre. El enlace del organizador al registro CTF7 redirige a login y no permite comprobar sin cuenta si acepta altas. No se agrega registration_deadline ni se afirma inscripción o admisión del usuario. Se mantienen el 20/12 de 08:30 a 14:30 UTC, acceso mundial gratuito, juego individual o hasta cuatro integrantes e Instagram y WhatsApp obligatorios; no se modifican fechas, elegibilidad o premios existentes."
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
      "prizes": "Valor comercial anunciado: más de $7.400. Top 5: .xyz, SkillBit, Campfire, kMAPTA/kWAPTA y Scrimba Pro; White Knight Labs para Top 3. Certificados Top 10 y Top 50.",
      "description": "La portada amplió premios y precisó las reglas desde la revisión del 13/12. Agrega al primer puesto un curso de certificación on-demand de White Knight Labs a elección del ganador con voucher de examen; al segundo dos Academy Access Passes de seis meses y al tercero uno. Cada puesto del primero al quinto recibe además dos suscripciones Scrimba Pro de doce meses. Se conservan los premios ya anunciados de dominios .xyz, SkillBit, Campfire Security Hacker Club y vouchers kMAPTA/kWAPTA, además de certificados Top 10 y Top 50. El organizador anuncia más de $7.400 de valor comercial confirmado y más premios pendientes, sin convertir esa valoración en dinero efectivo garantizado. Las reglas ahora permiten expresamente asistencia de IA, pero cada resolución debe estar dirigida por una persona que comprenda el resultado. IA, ejecución simbólica, fuzzers y scripts no pueden resolver retos, recuperar ni enviar flags de manera independiente. Se mantienen una cuenta por persona, un solo equipo, prohibición de compartir flags y ataques limitados a los objetivos de retos. El registro no publica costo, cierre ni elegibilidad precisa. Discord identifica el servidor, pero exige cuenta para leer anuncios. Se recuperan URL y verificación oficiales frente a CTFtime en la carga actual. Las fechas visibles siguen sin zona rotulada; se conservan exactamente las fechas ISO existentes y sus segundos."
    }
  ]
}
```

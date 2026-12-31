# CTF Deep Check — 2026-12-31

Usé un navegador real con JavaScript y pude leer **los 8 portales oficiales principales seleccionados**. UofT sigue mostrando la edición 2026 y JerseyCTF mezcla el anuncio VII con contenido VI; no se trasladaron sus condiciones anteriores a 2027. El nuevo portal de juego de GaianSpace devolvió HTTP 403, aunque su web informativa y reglas sí fueron legibles. Se revisaron ocho eventos existentes: **cuatro con información adicional y cuatro sin cambios**. No se enviaron formularios, ingresaron datos de edad, crearon cuentas ni realizaron inscripciones.

La rotación dejó **18 eventos finalmente fuera de la cola**, después de excepciones y relleno. Al corte, el próximo retorno era `entropy-ctf-2027`, el **31/12/2026 a las 12:02:14 ART**, por cumplirse un día desde su revisión con novedades; `magnet-virtual-summit-ctf-2027` y `hackyctf-2027` vuelven a la misma hora. Es anterior a sus excepciones de próximos siete días. Corte fijo: **31/12/2026 a las 11:56:48 ART**; no se recalculó la cola durante la investigación. Se consultaron los 68 informes procesados y sus commits de creación, tomando la revisión más reciente por evento. Las novedades sustituyen cualquier pausa anterior sin cambios.

Había 29 candidatos: 11 habilitados y 18 pausados. Se tomaron los primeros ocho por prioridad e inicio efectivo, sin necesidad de relleno. Otros tres habilitados quedaron fuera por el máximo, no por rotación. Todos los seleccionados carecen de estado. GaianSpace cumple la excepción por comienzo en los próximos siete días; su cierre ya pasó y no se usó como excepción futura. Los comienzos pasados tampoco se trataron como excepción.

Orden final: `gaian-space-perihelion-ctf-2027`, `uoftctf-2027`, `exorvio-first-flag-ctf-2027`, `jordansec-ctf-2027`, `mna-live-ctf-challenge-2027`, `fluffyotterctf-2027`, `ehax-ctf-2027`, `jerseyctf-vii-2027`.

**Información adicional confirmada**

- `gaian-space-perihelion-ctf-2027` — Portada y Rules ya dicen inscripción cerrada el 30/12 a las 18:00 UTC, sin cambio del cierre cargado. Se incorpora el enlace nuevo a ctf.gaian.space y su limitación de acceso: portal y sitemap devolvieron 403; Discord requiere cuenta. CTFtime fue la última alternativa y confirma fechas, pero sus premios difieren de las reglas propias: se conservan los importes oficiales de Rules. No se infiere acceso del usuario. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Portal nuevo](https://ctf.gaian.space) · [Sitemap del portal](https://ctf.gaian.space/sitemap.xml) · [Discord](https://discord.gg/P838EdGd4m) · [CTFtime](https://ctftime.org/event/3492)
- `uoftctf-2027` — Se registra una regla ausente en el repo: el anuncio del organizador en CTFtime dice “LLM assistance will not be allowed.”. Se atribuye a ese anuncio y se conserva verified_by con CTFtime, sin marcar verificación del portal oficial 2027: la web propia sigue siendo de 2026 y Discord no expone anuncios sin cuenta. No se deducen costo, equipo o cierre. [Sitio propio todavía 2026](https://ctf.uoftctf.org/) · [Discord específico 2027](https://discord.gg/4mQP8Tk3JE) · [Anuncio 2027 en CTFtime](https://ctftime.org/event/3508/)
- `exorvio-first-flag-ctf-2027` — Se precisan bloqueo del equipo tras primera flag o pista, puntuación y costos de pistas, congelamiento del ranking y horario de resultados. La página ya carga en navegador; el alta comienza con una pregunta de edad, sin enviar datos. Fechas, gratuidad, edad mínima, Open, tamaño y condición del certificado ya cargados se mantienen. [Convocatoria, reglas y FAQ](https://exorvio.com/events/first-flag-ctf-2027) · [Alta](https://exorvio.com/auth?next=%2Fevents%2Ffirst-flag-ctf-2027%2Fplay)
- `fluffyotterctf-2027` — La web oficial ya carga y confirma el fin exacto a las 15:59:59 UTC del 28/02, un segundo antes del end existente. Se corrige solo end, se incorpora la URL oficial y “oficial”. About confirma categorías y enfoque para principiantes. La ruta de registro todavía no abrió: se documenta abajo sin inventar apertura o cierre. [Portada](http://fluffyotterc.tf/) · [About](http://fluffyotterc.tf/about) · [Registro pendiente](http://fluffyotterc.tf/ctf)

Solo se investigaron eventos presentes en data/events.json. Se conservan exactamente id, name y start; la única modificación de calendario propuesta es el segundo de fin de FluffyOtter confirmado por su portada. Los overrides se usaron solo para selección, prioridad, orden y excepciones, incluida disponibilidad del cierre; no se copiaron al JSON. No se afirma inscripción ni clasificación del usuario.

## Revisados sin cambios

- `jordansec-ctf-2027` — Portada mantiene alcance mundial, máximo cuatro y 24 horas online; el briefing sigue con “To be announced” en Registration, Entry fee, Eligibility, Team size y calendario. La guía de registro continúa pública y el evento directo en RSEC conduce a login. La agenda del organizador mantiene 15–16/01 a las 15:00 de Amán (UTC+3), coincidente con start/end; no se interpreta el calendario pendiente del briefing como aplazamiento. Sin cierre ni costo nuevos. [Portal](https://ctf.jordansec.org/) · [Guía](https://ctf.jordansec.org/register) · [Evento con login](https://labs.rsec.uk/events/jordansec-ctf) · [Agenda](https://jordansec.org/events/ctftime-3514/)
- `mna-live-ctf-challenge-2027` — Guía y registro conservan 31/01 de 11:00 a 13:00 IST, INR 199 por UPI/UTR, Google, perfil completo, teléfono/foto y consentimiento para YouTube. First Blood, desempate, congelamiento y premios ya están registrados. No se encuentra cierre, tamaño de equipo explícito ni alternativa de pago desde Argentina. El portal requiere Google para continuar; no se inició sesión. [Guía oficial](https://www.mnatech.in/blog/mna-live-ctf-challenge-2027-guide) · [Registro](https://labs.mnatech.in/ctf-auth.php)
- `ehax-ctf-2027` — Portada y reglas mantienen 27/02 a las 06:30 UTC hasta 28/02 a las 18:29 UTC, sin límite de integrantes, una plantilla por jugador y restricciones ya documentadas de colaboración, ataques, escaneo, fuerza bruta y writeups. “Coming soon” sin formulario, costo, cierre ni elegibilidad precisa; premios “The prize pool will be announced soon. Join the Discord to hear first.”. Discord solo permite invitación y exige cuenta para anuncios, todavía titulado EHAX CTF '26; el enlace CTFtime de la portada corresponde a 2026 y no se usa para condiciones de 2027. [Portada y reglas](https://ctf.ehax.in/) · [Discord](https://discord.gg/ESC9kx4dMJ)
- `jerseyctf-vii-2027` — La portada anuncia VII en primavera de 2027, pero FAQ, patrocinio y formulario siguen identificados como VI. El formulario anterior incluye Argentina y no limita equipos, pero eso no confirma admisión, tamaño ni costo de VII. CTFtime mantiene 13/03 a las 17:00 UTC hasta 14/03 a las 16:00 UTC, modalidad híbrida y rating futuro pendiente. No se propone cambio por falta de fuente oficial VII más precisa. [Portada](https://jerseyctf.com/) · [Formulario aún VI](https://ctf.jerseyctf.com/register) · [CTFtime VII](https://ctftime.org/event/3458)

**Registro pendiente de FluffyOtter (evento con novedades en el JSON, no revisión global sin cambios):** `fluffyotterctf-2027` muestra literalmente “Sorry! We have not opened registrations yet.” en /ctf, aunque la portada diga Register now. No hay fecha de apertura ni cierre. No se infiere gratuidad por la licencia de dominio público de la web. Esta nota documenta el campo pendiente; las novedades del JSON prevalecen para la rotación.

```json
{
  "events": [
    {
      "id": "gaian-space-perihelion-ctf-2027",
      "name": "GaianSpace Perihelion CTF 2027",
      "start": "2027-01-02T18:00:00.000Z",
      "url": "https://gaian.space/ctf/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "description": "La portada y Rules ahora confirman que la inscripción cerró el 30/12/2026 a las 18:00 UTC y sustituyen Sign Up por el enlace al portal de juego https://ctf.gaian.space. No se modifica registration_deadline: coincide con el valor ya cargado. El portal y su sitemap devolvieron 403 Forbidden de nginx; la invitación Discord identifica GaianSpace CTF, pero requiere cuenta para leer canales. La portada y reglas siguen confirmando 02–03/01/2027 de 18:00 a 18:00 UTC y equipos 1–3; no se cambia el calendario ni se infiere acceso del usuario. Las reglas oficiales conservan premios de 10.000/5.000/2.500 SATS y 5.000 al writeup de categoría, mientras la ficha CTFtime muestra importes mayores; se priorizan las reglas propias y no se reemplaza prizes. Costo no publicado. Se conserva la URL informativa oficial; no se intenta eludir el bloqueo del portal."
    },
    {
      "id": "uoftctf-2027",
      "name": "UofTCTF 2027",
      "start": "2027-01-09T00:00:00.000Z",
      "url": "https://ctftime.org/event/3508/",
      "verified_by": [
        "ctftime"
      ],
      "description": "El anuncio de la edición 2027 publicado por el organizador en CTFtime indica expresamente que no se permitirá asistencia de LLM, regla no registrada en la descripción existente. Se agrega con atribución a ese anuncio; no se presenta como reglamento completo revisado en el sitio propio. CTFtime mantiene 09–11/01/2027 de 00:00 a 00:00 UTC y peso futuro pendiente, sin cambiar start/end ni ctftime_rated. El sitio propio sigue mostrando UofTCTF 2026 finalizado: no se trasladan sus divisiones, equipo ilimitado, premios ni registro a 2027. La invitación específica identifica UofTCTF 2027, pero exige cuenta para acceder a anuncios. Siguen sin costo, cierre exacto, tamaño de equipo o elegibilidad específica 2027 confirmados. Se conserva la URL CTFtime y verified_by sin agregar oficial, porque el portal propio todavía es de la edición anterior."
    },
    {
      "id": "exorvio-first-flag-ctf-2027",
      "name": "Exorvio First Flag CTF 2027",
      "start": "2027-01-09T06:30:00.000Z",
      "url": "https://exorvio.com/events/first-flag-ctf-2027",
      "verified_by": [
        "oficial"
      ],
      "description": "La convocatoria completa ya es legible en navegador y precisa reglas adicionales: el equipo queda bloqueado al resolver su primera flag o abrir una pista; hasta entonces se permite cambiar integrantes. Puntos fijos de 50 para la primera flag, 100 para fáciles y 200 para fácil-intermedio; primera pista gratuita y segunda con costo de un cuarto del valor solo si el equipo resuelve el reto. El ranking público se congela durante la última hora, desde el 10/01/2027 a las 05:30 UTC; resultados y certificados se anuncian una hora después del cierre, a las 07:30 UTC. Se mantienen 09–10/01 de 06:30 a 06:30 UTC, 20 retos, gratuidad, equipos 1–3, edad mínima 18 y división Open para jugadores experimentados. El certificado exige cinco resoluciones del equipo y se ofrece en PNG/PDF con enlace de verificación. El alta pública se detiene primero en una pregunta de edad; no se ingresó dato alguno ni se creó cuenta. Sin cierre de inscripción independiente publicado."
    },
    {
      "id": "fluffyotterctf-2027",
      "name": "FluffyOtterCTF 2027",
      "start": "2027-02-26T04:00:00.000Z",
      "url": "http://fluffyotterc.tf/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "end": "2027-02-28T15:59:59.000Z",
      "description": "El sitio oficial ya es legible en navegador. La portada confirma inicio 26/02/2027 a las 04:00 UTC y fin 28/02/2027 a las 15:59:59 UTC; se corrige end, que en data/events.json era 16:00:00 UTC, un segundo después. Se conserva exactamente start y se reemplaza la ficha CTFtime por la URL oficial, agregando oficial a verified_by. About confirma primera edición especialmente orientada a principiantes e invita a todos los perfiles y niveles, con crypto, stego, reversing, pwn, web y misc. Aunque la portada dice Register now, /ctf informa literalmente Sorry! We have not opened registrations yet. No se anuncia fecha de apertura, cierre, costo ni tamaño de equipo; la licencia de dominio público del sitio no confirma gratuidad del concurso. No se enviaron datos."
    }
  ]
}
```

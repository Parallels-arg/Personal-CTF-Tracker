# CTF Deep Check — 2026-12-29

Usé un navegador real con JavaScript y pude leer **7 de los 8 sitios oficiales principales**, además del formulario oficial de MITRE 2027. La portada y el sitemap de MITRE quedaron en verificación de Cloudflare; su alternativa textual oficial fue legible. Se revisaron ocho eventos existentes: **dos con información adicional y seis sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **14 eventos finalmente fuera de la cola**, después de excepciones y relleno. Al corte, el próximo retorno era `entropy-ctf-2027`, el **29/12/2026 a las 12:04:20 ART**, por cumplirse un día desde su revisión con novedades; `dead-noctis-ctf-2027-quals` y `lnmhacks-9-ctf-2027` vuelven a la misma hora. Es anterior a sus excepciones de próximos siete días. Corte fijo: **29/12/2026 a las 11:58:13 ART**; no se recalculó la cola durante la investigación. Se consultaron los 66 informes procesados y sus commits de creación, tomando la revisión más reciente de cada evento. Una revisión con novedades sustituye cualquier pausa anterior sin cambios.

Había 32 candidatos: 18 habilitados y 14 pausados. Se tomaron los primeros ocho por prioridad e inicio efectivo, sin necesidad de relleno. Otros diez habilitados quedaron fuera por el máximo, no por rotación. Todos los seleccionados carecen de estado. GaianSpace cumple la excepción por inicio y cierre en los próximos siete días. Los comienzos pasados no se trataron como excepción futura.

Orden final: `pothloe-ctf-2026`, `the-last-flag-2026`, `gaian-space-perihelion-ctf-2027`, `secosys-ctf-2027`, `mitre-ectf-2027`, `questcon-ctf-2027`, `mna-live-ctf-challenge-2027`, `bitsctf-2027`.

**Información adicional confirmada**

- `the-last-flag-2026` — La ficha ya muestra 54 retos y el estado en curso; se agregan precisiones del reglamento de juego limpio y publicación de writeups. Registro gratuito, abierto e individual ya cargado; no se encontró cierre independiente ni premios. [Ficha](https://www.nexactf.tech/events/27) · [Términos](https://www.nexactf.tech/terms-of-service) · [Alta pública](https://www.nexactf.tech/auth/register)
- `mna-live-ctf-challenge-2027` — Se detallan First Blood de 2.000 XP, desempate, congelamiento del ranking en los últimos quince minutos, igualdad del paquete de premios para los puestos 1–5 y exposición permanente de nombre/foto en el Hall of Fame. Google, perfil completo y pago UPI siguen exigidos; no se confirmó alternativa desde Argentina, cierre de inscripción o tamaño de equipo. [Guía oficial](https://www.mnatech.in/blog/mna-live-ctf-challenge-2027-guide) · [Registro público](https://labs.mnatech.in/ctf-auth.php)

Solo se investigaron eventos de data/events.json. Se conservan exactamente id, name y start; no se propone cambiar end ni registration_deadline. Los overrides se usaron únicamente para selección, prioridad, orden y excepciones, incluida disponibilidad del cierre; no se copiaron al JSON. No se afirma inscripción ni clasificación del usuario.

## Revisados sin cambios

- `pothloe-ctf-2026` — Portada, portal, Rules y registro mantienen fin 29/12 a las 20:00 UTC, equipos de cualquier tamaño y una inscripción por equipo. Las condiciones de Discord/writeups para clasificación, premios presenciales y prohibición de IA salvo traducción/OCR ya están cargadas. Registro pide usuario, correo verificable y contraseña, sin costo ni cierre publicados. Premios siguen “TBA”; no se interpreta el fin del juego como cierre de inscripción. [Portada](https://pothloe.cc/) · [Portal](https://yalp.eolh.top/) · [Reglas](https://yalp.eolh.top/rules) · [Registro](https://yalp.eolh.top/register)
- `gaian-space-perihelion-ctf-2027` — Portada, Rules, Terms y Sign Up conservan 02–03/01 a las 18:00 UTC y cierre 30/12 a las 18:00 UTC (**15:00 ART**), equipos 1–3, registro individual y alcance internacional con mayoría de edad o consentimiento parental. Reglas permiten herramientas y agentes; Terms mantiene envío manual de flags. No se publica costo; la ausencia de pago en el formulario no confirma gratuidad. No cambió ningún dato registrado. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Términos](https://gaian.space/ctf/terms/) · [Registro](https://gaian.space/ctf/signup/)
- `secosys-ctf-2027` — La portada habla de la final presencial del 02–03/04 y dice “More details on the schedule, registration, and participation requirements will follow soon.”. La página específica Registration sí mantiene clasificatoria online 11–31/01, registro 20/12–25/01, máximo cuatro, cualquier nacionalidad, correo central y mismo nombre/correo de equipo en el Cyber Range; los quince mejores son invitados a la final. No se confunde el anuncio general con cierre del registro online. Falta hora/zona exactas del 25/01. El portal de tickets mostró “Forbidden” también tras recargar y su versión textual no pudo recuperarse; no surgió información nueva ni se modificó la gratuidad ya verificada. [Portada de la edición](https://www.unibw.de/secosys-en/ctf/edition-2027) · [Registro específico](https://www.unibw.de/secosys-en/ctf/registration) · [Tickets, acceso denegado](https://events.unibw.de/code/ctf/)
- `mitre-ectf-2027` — Portada y sitemap quedaron en verificación de Cloudflare. La alternativa textual mantiene 20/01–14/04, handoff 03/03, registro tardío hasta 31/01 y garantía de incorporación al inicio si se registra hasta 13/01, sin hora/zona de cierre. El formulario 2027 sí carga: sigue dirigido a asesores y dice “an individual competitor registration form will be released in December.”. No se confirma apertura individual ni se inventa fecha. Rules sigue titulado 2026; no se trasladan sus excepciones a 2027. Sin novedad que resuelva asesor o acuerdo aplicable al usuario. [Portada, lectura textual](https://ectf.mitre.org/) · [Sitemap intentado](https://ectf.mitre.org/sitemap.xml) · [Información para asesores](https://ectf.mitre.org/team-advisors/) · [Formulario oficial 2027](https://forms.cloud.microsoft/g/P0AxZuzTnS) · [Documentación todavía 2026](https://rules.ectf.mitre.org/)
- `questcon-ctf-2027` — Portada, Rules y FAQ conservan 23–24/01 a las 10:00 IST, equipos 1–5, apertura internacional y premios INR 7.000/5.000/3.000. La fecha de cierre sigue siendo 22/01 sin hora ni zona, insuficiente para un instante ISO con offset. REGISTER NOW conduce a login de CTF7 con CAPTCHA; no se inició sesión ni se verificó inscripción. No hay dato nuevo que complete el cierre exacto. [Portada y FAQ](https://questcon.ctf7.com/) · [Registro/consola](https://questcon.ctf7.com/console/)
- `bitsctf-2027` — Portada oficial y calendario mantienen 05–07/02 a las 12:00 IST, 48 horas; la web del club no agrega registro o costo de esta edición. CTFtime mantiene equipos sin límite, scoring dinámico, exclusión de autores/miembros centrales, premios “TBD” y rating futuro pendiente. Dice “Full rules, registration, and Discord link will be available on the official BITSCTF website.”; no se inventa apertura ni cierre ni se confunde el interés en CTFtime con inscripción. [Portada](https://ctf.bitskrieg.in/) · [Club](https://bitskrieg.in/) · [CTFtime](https://ctftime.org/event/3533/)

```json
{
  "events": [
    {
      "id": "the-last-flag-2026",
      "name": "The Last Flag 2026 — NexaCTF",
      "start": "2026-12-29T06:00:00.000Z",
      "url": "https://www.nexactf.tech/events/27",
      "verified_by": [
        "oficial"
      ],
      "description": "La ficha oficial ya muestra el evento en curso con 54 retos, incluido Windows, Database Security, DevSecOps, Mobile, reversing y pwn; confirma 29/12/2026 a las 09:00 EAT hasta 31/12 a las 09:00 EAT, coincidentes con los ISO existentes. Registro abierto, gratuito, individual y sin clave, sin cierre independiente publicado. Los términos vigentes desde el 11/12 precisan una cuenta por persona, correo verificado, resolución individual para este evento, prohibición de compartir flags, soluciones o pistas y de publicar writeups de eventos activos salvo autorización. Prohíben bots, scripts y fuerza bruta contra envíos, login y otras funciones de plataforma; un bug que otorgue puntos o acceso indebidos debe reportarse sin explotarlo. El alta pública acepta correo o Google y exige aceptar términos; no se creó cuenta ni se verificó acceso personal. Se conservan los requisitos de edad y elegibilidad ya registrados y no se anuncian premios."
    },
    {
      "id": "mna-live-ctf-challenge-2027",
      "name": "MNA Live CTF Challenge 2027",
      "start": "2027-01-31T05:30:00.000Z",
      "url": "https://www.mnatech.in/blog/mna-live-ctf-challenge-2027-guide",
      "verified_by": [
        "oficial"
      ],
      "description": "La guía oficial detalla reglas de clasificación no registradas previamente: cada First Blood suma 2.000 XP; en empate de XP y cantidad de retos resueltos queda antes quien logró su última resolución más temprano. El ranking se congela de 12:45 a 13:00 IST el 31/01/2027 (04:15–04:30 ART), sin modificar la ventana del concurso de 11:00 a 13:00 IST. Los puestos 1–5 reciben el mismo paquete anunciado: dos meses de labs, buzo, certificado, hasta 50% de beca, mentoría/apoyo de inserción y nombre/foto permanentes en el Hall of Fame del sitio; no implica contratación garantizada. El registro público exige Google y perfil completo con nombre, teléfono/WhatsApp, foto y consentimiento para mostrarse en YouTube; la guía mantiene INR 199 mediante UPI y UTR de doce dígitos. No se publica cierre de inscripción, límite de equipo explícito ni alternativa de pago desde Argentina. No se inició sesión ni se pagó; se conservan fechas y evaluación de elegibilidad existentes."
    }
  ]
}
```

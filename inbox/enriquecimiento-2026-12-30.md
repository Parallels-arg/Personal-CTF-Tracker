# CTF Deep Check — 2026-12-30

Usé un navegador real con JavaScript y pude leer **los 8 sitios oficiales principales**, además de reglas, términos, FAQ y registros públicos. B3alth cargó después de su validación inicial y Unstop después de completar la carga; no fue necesario recurrir a fuentes alternativas por caída. Se revisaron ocho eventos existentes: **cuatro con novedades y cuatro sin cambios**. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **17 eventos finalmente fuera de la cola**, después de excepciones y relleno. Al corte, el próximo retorno era `uoftctf-2027`, el **30/12/2026 a las 12:02:10 ART**, por fin de pausa; `jordansec-ctf-2027` vuelve a la misma hora. Es anterior a sus excepciones de próximos siete días. Corte fijo: **30/12/2026 a las 11:55:49 ART**; no se recalculó la cola durante la investigación. Se consultaron los 67 informes procesados y sus commits de creación, tomando la revisión más reciente por evento. Las novedades sustituyen cualquier pausa anterior sin cambios.

Había 31 candidatos: 14 habilitados y 17 pausados. Se tomaron los primeros ocho por prioridad e inicio efectivo, sin necesidad de relleno. Otros seis habilitados quedaron fuera por el máximo, no por rotación. Todos los seleccionados carecen de estado. GaianSpace cumple la excepción por comienzo y cierre en los próximos siete días. Los comienzos pasados no se trataron como excepción futura.

Orden final: `gaian-space-perihelion-ctf-2027`, `entropy-ctf-2027`, `dead-noctis-ctf-2027-quals`, `lnmhacks-9-ctf-2027`, `b3alth-cyber-warfare-2027`, `magnet-virtual-summit-ctf-2027`, `hackyctf-2027`, `la-ctf-2027`.

**Novedades confirmadas**

- `entropy-ctf-2027` — El alta enlaza Terms and Conditions actualizados hoy: cuenta desde 13 años y consulta a un adulto antes de pagar para menores de 18. El requisito de edad está cumplido, pero no hay admisión geográfica explícita al CTF; se conserva la incertidumbre. No se confunde Supporter Pass con una entrada al evento. [Evento](https://ctf.rarebytehub.com/events/entropy) · [Reglas](https://ctf.rarebytehub.com/events/entropy/rules) · [Registro](https://ctf.rarebytehub.com/register) · [Términos generales](https://rarebytehub.com/terms/)
- `b3alth-cyber-warfare-2027` — La web oficial ya es legible. Se confirma directamente gratuidad, cierre 04/02 a las 20:59 UTC y cinco integrantes obligatorios al check-in; se cambia url de CTFtime a la web oficial y se agrega “oficial”. Se incorporan restricciones de plantilla y alcance; no hay cambio de calendario. [Portada](https://warfare.b3alth.space/) · [Reglas](https://warfare.b3alth.space/rules) · [Alta G24Sec](https://g24sec.tech/signup?redirect_to=https%3A%2F%2Fwarfare.b3alth.space%2F%3Fregister%3D1)
- `magnet-virtual-summit-ctf-2027` — Se precisa un año de formación entre los premios, podio sin IA y primer puesto con IA. El blog limita AI-Assisted a las tres horas del evento principal y aclara disponibilidad de los cifrados semanales. Sigue sin explicitar tamaño de equipo; la cuenta individual del tablero no se interpreta como prohibición de equipos. [CTF](https://magnetvirtualsummit.com/capture-the-flag/) · [Registro](https://magnetvirtualsummit.com/ctf-registration/) · [Blog oficial 2027](https://www.magnetforensics.com/blog/magnet-virtual-summit-2027-ctf-new-challenges-new-leaderboards/) · [FAQ](https://magnetvirtualsummit.com/faq/) · [Tablero público](https://mvs2027.ctfd.io/)
- `hackyctf-2027` — Reglas y términos publican entrega obligatoria de trabajo en ZIP en una ventana de diez minutos tras el cierre, prohibición de IA también para prepararlo, retención indefinida y condiciones concretas del certificado. Portada y reglas indican 31 retos, aunque quedan textos antiguos de 30. Se conservan fechas y divisiones. No se confunde el plazo del ZIP con cierre de inscripción. [Portada](https://ctf.hackyc.cc/) · [Reglas](https://ctf.hackyc.cc/rules) · [FAQ](https://ctf.hackyc.cc/faq) · [Registro](https://ctf.hackyc.cc/register) · [Términos](https://ctf.hackyc.cc/terms-of-service)

Solo se investigaron eventos presentes en data/events.json. Se conservan exactamente id, name y start; no se propone modificar end. Los overrides se usaron solo para selección, prioridad, orden y excepciones, incluida disponibilidad del cierre; no se copiaron al JSON. El cierre de B3alth incluido en el JSON fue confirmado en su sitio oficial y coincide con el valor existente. No se afirma inscripción, aprobación ni clasificación del usuario.

## Revisados sin cambios

- `gaian-space-perihelion-ctf-2027` — Portada, Rules, Terms y Sign Up mantienen 02–03/01 a las 18:00 UTC y cierre de inscripción **hoy 30/12/2026 a las 15:00 ART** (18:00 UTC). Registro individual, equipos 1–3, requisito de edad, envío manual de flags y premios ya cargados sin cambios. No se publica costo; el formulario sin pago no prueba gratuidad. No se envió el alta ni se presupone registro personal. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Términos](https://gaian.space/ctf/terms/) · [Registro](https://gaian.space/ctf/signup/)
- `dead-noctis-ctf-2027-quals` — La convocatoria oficial de KL University en Unstop mantiene clasificatoria 17/01 de 09:00 a 21:00 IST, cierre 15/01 a las 23:59 IST, gratuidad, equipos 1–3 y límites de India/estudiantes de grado/ingeniería/16–27 años. Ranking y writeups determinan los cincuenta finalistas; fondo y reparto de premios ya cargados sin cambios. No se relajan restricciones de país o edad. “Registered” es el contador público, no un estado personal. [Convocatoria oficial, registro, plazos y premios](https://api.unstop.com/hackathons/dead-noctis-ctf-koneru-lakshmaiah-education-foundation-kl-university-guntur-1866684)
- `lnmhacks-9-ctf-2027` — Portada y FAQ mantienen CTF online mundial, 48 horas, 22–24/01, equipos 1–2, una cuenta/un equipo por participante, CRTP/vouchers y n8n para primeros 500 ya incorporados. No se encuentra cierre específico del CTF. Rules & Tracks dice “Competition rules, judging criteria, track briefs, and sponsor bounties will be announced shortly.”; corresponde a la página general, no prueba un aplazamiento del CTF ni un cierre de registro. DoraHacks y selección por perfiles son del hackathon presencial; no se trasladan al CTF. [Portada](https://www.lnmhacks.com/) · [FAQ](https://www.lnmhacks.com/faq) · [Reglas generales por anunciar](https://www.lnmhacks.com/rules-tracks)
- `la-ctf-2027` — La portada conserva 19–21/02 a las 18:00 PST, Open internacional sin límite y UCLA con restricciones propias. Premios concretos siguen por anunciar: “Prizes, including writeup prizes, will be announced closer to the competition date. Stay tuned!”. CTF Platform lleva a una página que dice “The CTF is over”, con contenido de una edición anterior; no se aplica su condición de contacto estadounidense para premios ni su reglamento a 2027. No se halló registro, costo o cierre específico vigente de 2027; el RSVP visible es presencial. No se cambian las fechas por el mensaje del portal anterior. [Portada 2027](https://lac.tf/) · [Plataforma enlazada, edición anterior](https://platform.lac.tf/)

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
      "eligibility": "Cuenta Rare Byte Hub desde 13 años; menores de 18 deben consultar a un adulto antes de pagar. Admisión geográfica al CTF no explicitada · para vos: dudoso",
      "description": "El alta de Rare Byte Hub ahora enlaza Terms and Conditions, actualizados el 30/12/2026: para crear cuenta se requieren al menos 13 años y los menores de 18 deben consultar a un progenitor o tutor antes de pagar. Se incorpora este requisito general de cuenta sin inferir admisión geográfica al CTF. El Supporter Pass mencionado en esos términos es un producto general y no confirma costo ni requisito de compra para Entropy. Se mantienen 16–17/01/2027 de 12:00 a 12:00 UTC, máximo cuatro, una cuenta y un equipo por persona y los premios/condiciones ya cargados. No se publican cierre exacto de inscripción ni costo del evento; unirse exige login. No se creó cuenta ni se aceptaron términos."
    },
    {
      "id": "b3alth-cyber-warfare-2027",
      "name": "B3alth Cyber Warfare 2027",
      "start": "2027-02-05T19:00:00.000Z",
      "url": "https://warfare.b3alth.space/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "fee": "gratis",
      "team_size": "exactamente 5 integrantes al check-in; un equipo por persona",
      "registration_deadline": "2027-02-04T20:59:00.000Z",
      "description": "El sitio oficial ya es legible con JavaScript y confirma calendario, gratuidad, cierre 04/02/2027 a las 23:59 EAT (20:59 UTC) y exactamente cinco integrantes al check-in. Se sustituye la ficha CTFtime por la URL oficial y se agrega verificación oficial. Las reglas no admiten equipos con menos de cinco ni suplentes después del bloqueo de plantilla; antes del bloqueo el organizador puede aprobar reemplazos por emergencia documentada, sin publicar hora de ese bloqueo. Cada jugador debe tener una cuenta G24Sec y pertenecer a un solo equipo. El alta pública incluye Argentina; no se infiere aprobación del equipo. Cada equipo defiende tres servicios; ataque limitado a servicios/puertos declarados, con controlador, checker, VPN, plataforma y redes de gestión fuera de alcance. Acceso tras aprobación y check-in. Se conservan start y end existentes, coincidentes con 05/02 a las 19:00 UTC hasta 06/02 a las 07:00 UTC; no se creó cuenta."
    },
    {
      "id": "magnet-virtual-summit-ctf-2027",
      "name": "Magnet Virtual Summit 2027 CTF — Powered by Hexordia",
      "start": "2027-02-11T16:00:00.000Z",
      "url": "https://magnetvirtualsummit.com/capture-the-flag/",
      "verified_by": [
        "oficial"
      ],
      "prizes": "Un año de formación de Magnet Forensics, monedas conmemorativas, merchandising y tarjetas Amazon, entre otros; podio 1.º–3.º sin IA y premio al 1.º con IA; reparto específico no publicado.",
      "description": "La portada precisa un año completo de formación de Magnet Forensics entre los premios, además de monedas, merchandising y tarjetas Amazon, sin asignar cada artículo a un puesto. El blog oficial de 2027 aclara podio 1.º–3.º en Unassisted y premio al 1.º en AI-Assisted. La categoría con IA se habilita solo durante las tres horas del evento principal; los cifrados previos se publican en Unassisted, permanecen disponibles si se pierde una semana y aparecen en ambos tableros durante el evento principal. No se resuelven cifrados en esta revisión. Se conservan 11/02 de 11:00 a 14:00 ET, cierre 08/02 a las 16:00 ET y registro del CTF y del tablero con el mismo correo. El tablero público permite alta con usuario, correo y contraseña, pero no explicita tamaño de equipo. La FAQ mantiene admisión discrecional de Magnet Forensics; no se confirma admisión personal ni se cambia la evaluación de elegibilidad."
    },
    {
      "id": "hackyctf-2027",
      "name": "HackYCTF 2027 — DESCENT",
      "start": "2027-02-20T01:00:00.000Z",
      "url": "https://ctf.hackyc.cc/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "prizes": "Certificado PDF firmado para participantes con más de 0 puntos netos, sin ban y con ZIP de trabajo entregado a tiempo; publicación 28/02/2027 a las 14:00 NZDT.",
      "description": "Las reglas oficiales ahora detallan 31 retos, incluido Feedback en las últimas dos horas; algunos textos de portada/pie todavía dicen 30. Se mantienen 20–21/02/2027 a las 14:00 NZDT, individual y divisiones existentes. Requisito adicional importante: conservar scripts, comandos, notas o secuencia de trabajo y subir un único ZIP en https://ctf.hackyc.cc/workings del 21/02/2027 a las 01:00 a 01:10 UTC (20/02, 22:00–22:10 ART), exclusivamente después del cierre. Máximo 50 MB comprimidos y 100 MB extraídos, sin contraseña ni archivos comprimidos anidados, incluidos documentos Office; usar PDF/texto. No se puede reemplazar ni borrar la entrega; correcciones requieren ticket Discord. Se prohíbe IA también para redactar, resumir u ordenar el trabajo y ZIP. Sin entrega puntual no hay certificado y puede haber sanción manual; certificados requieren más de cero puntos netos y ausencia de ban, y se publican una semana después. Los ZIP se retienen indefinidamente para revisión de juego limpio y elegibilidad del certificado. El ranking no se congela; las apelaciones cierran dos horas después del evento. Registro público sin cierre ni costo explícitos; no se infiere gratuidad ni se modifica el calendario."
    }
  ]
}
```

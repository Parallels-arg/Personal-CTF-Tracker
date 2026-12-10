# CTF Deep Check — 2026-12-10

Usé un navegador real con JavaScript y pude leer **6 de los 8 sitios oficiales principales**: VianuCTF, Picanthon, CyberSlayer, Questcon, NullOrigin y EHAX. Además leí el anuncio firmado del organizador de Leo, Unstop, los portales de CTF7, formularios y términos oficiales, Cryptonite y las invitaciones públicas de Discord. niteCTF quedó en blanco por WebGL; DMOJ permaneció en verificación de seguridad. Se consultaron alternativas oficiales y CTFtime como respaldo. No se enviaron formularios ni se ingresó a cuentas.

La rotación dejó **15 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver es `blackpanda-labs-ctf-2026`, el **2026-12-10 a las 12:06:25 ART**, por cumplir un día desde su última revisión con novedades. La cola se fijó el **10/12/2026 a las 12:01:33 ART**: ese retorno era posterior al corte. Se comparó el fin de cada pausa con la entrada de su inicio o cierre efectivo en la ventana de próximos siete días. Había exactamente ocho habilitados y no fue necesario rellenar con pausados; ninguno quedó fuera por el límite de ocho. niteCTF, Leo, VianuCTF y Picanthon entraron por comienzo en los próximos siete días, aunque su última revisión fue sin cambios. Los otros cuatro no tenían una revisión previa en el historial de enriquecimiento. Todos ya estaban en data/events.json; no se buscaron eventos nuevos.

Orden final: `nitectf-2026`, `leos-20th-birthday-bash-2026`, `vianuctf-2026-qualifiers`, `picanthon-cyberseguridad-2026`, `cyberslayer-ctf-2027`, `questcon-ctf-2027`, `nullorigin-ctf-qualifier-2027`, `ehax-ctf-2027`.

- **CyberSlayer: cierre anterior al anunciado en CTF7.** Unstop, enlazado por el organizador como registro obligatorio, muestra **18/01/2027 a las 01:00 UTC**, equivalente al **17/01 a las 22:00 ART**. El texto alternativo de su imagen precisa **06:30:50 IST**, equivalente a **01:00:50 UTC**; se conserva esa precisión en el JSON. CTF7 sigue diciendo «Open until 21 Jan 2027»: se deja documentada la discrepancia y se usa el cierre del canal obligatorio de inscripción. Cada integrante debe tener además cuenta individual CTF7. La final online figura el 05/02 a las 13:00 UTC hasta el 06/02 a las 01:00 UTC, solo para clasificados. El portal confirma reparto INR 20.000/15.000/10.000 y reglas contra compartir soluciones y atacar la plataforma. El guidebook adjunto exige login; no se atribuyen condiciones que no pudieron leerse. La FAQ sigue diciendo participantes de India, sin resolver admisión desde Argentina: no se cambia a sí ni a no. [Portal oficial](https://cyberslayer.ctf7.com/) · [Registro oficial Unstop](https://unstop.com/competitions/cyberslayer-ctf-2027-kasegaon-education-societys-rajarambapu-institute-of-technology-rit-sangli-1834798) · [Ficha CTF7](https://ctf7.com/events/cyberslayer-ctf-2027/)
- **Questcon: URL del portal oficial comprobada.** Se reemplaza la ficha anfitriona por la página dedicada. La consola requiere autenticación. No se convirtió el cierre «22 January 2027» en un instante ISO porque falta hora y zona. Se mantienen fechas, gratuidad, acceso internacional y equipos 1–5. Discord solo permite ver la invitación sin cuenta. [Portal](https://questcon.ctf7.com/) · [Ficha y condiciones](https://ctf7.com/events/questcon-ctf-2027/) · [Discord](https://discord.gg/9BpjC2TxeK)
- **NullOrigin: edad y cambios de integrantes verificados.** La FAQ permite al capitán incorporar jugadores después y cambiar integrantes hasta dos veces; cada email pertenece a un solo equipo. El formulario incluye Argentina y una cuenta por jugador. Los términos exigen al menos 13 años y consentimiento del tutor entre 13 y 18; tu mayoría de edad está confirmada. Con la apertura mundial explícita, se indica **«para vos: sí»**, sin afirmar inscripción. Se verificaron también prohibiciones de compartir flags o soluciones durante la competencia y de atacar infraestructura. Sin cierre publicado. [Evento y FAQ](https://cyberhx.com/events/beyond-the-earth) · [Formulario](https://cyberhx.com/beyond-the-earth?registrationform) · [Términos](https://cyberhx.com/terms)
- **EHAX: reglamento ampliado respecto de los datos cargados.** Además del tamaño ilimitado y una plantilla por persona ya registrados, se confirman límites de escaneo, fuerza bruta, colaboración entre equipos y publicación de writeups. La portada sigue «Coming soon», sin formulario, costo o elegibilidad precisa. Los premios dicen «The prize pool will be announced soon. Join the Discord to hear first.». Discord requiere cuenta; el enlace CTFtime de la portada remite a 2026 y no se usa para verificar rating de 2027. [Portada y reglas](https://ctf.ehax.in/) · [Discord](https://discord.gg/ESC9kx4dMJ)

Se incluyen únicamente esos cuatro eventos con novedades o correcciones. Los overrides se usaron exclusivamente para seleccionar y ordenar; no se copiaron al resultado. Se conserva exactamente start de data/events.json en cada objeto y no se proponen cambios de calendario. No se agregan valores de ctftime_rated sin una comprobación nueva suficiente.

## Revisados sin cambios

- `nitectf-2026` — Sitio en blanco con error de consola «THREE.WebGLRenderer: Error creating WebGL context.». Sitemap HTTP 404; lectura sin JavaScript limitada a «You need to enable JavaScript to run this app.». El sitio institucional de Cryptonite no publica condiciones de esta edición. Discord muestra invitación niteCTF '26 y exige cuenta para leer canales. Como último respaldo, CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente. Sin cierre, costo, tamaño de equipo o elegibilidad precisa confirmados oficialmente. El aviso histórico «Registrations opening soon!» no pudo revalidarse hoy; no se inventa fecha. [Portal](https://nitectf.cryptonitemit.in/) · [Institución](https://cryptonitemit.in/) · [Discord](https://discord.gg/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en «Performing security verification» sin llegar a la ficha; no se completó el desafío. El anuncio firmado de SanguineChameleon fue legible y mantiene 11/12 a las 22:00 ART hasta 12/12 a las 22:00 ART, equipos 1–10, premios y prohibición de IA generativa interactiva ya cargados. No aporta costo ni cierre. La lectura textual de CTFtime tampoco estuvo accesible; no se deducen condiciones de registro de una invitación pública. [Concurso](https://dmoj.ca/contest/leo20) · [Anuncio oficial](https://codeforces.com/blog/entry/158417)
- `vianuctf-2026-qualifiers` — Portada, reglamento y CyberEDU cargaron con JavaScript. Mantienen 12–13/12 de 07:00 a 07:00 ART, formato individual, categorías Juniors menores de 19 y Seniors desde 19, y final presencial en Bucarest el 23/01/2027 para los 30 mejores de cada categoría. Las reglas de colaboración, infraestructura, flag hoarding e IA en la final ya estaban registradas. CyberEDU requiere autenticación para inscribirse y Discord solo muestra invitación. Ninguna fuente pública consultada resuelve costo, cierre o admisión de universitarios desde Argentina; se conserva la elegibilidad dudosa. [Portada](https://vianuhack.club/) · [Reglas](https://vianuhack.club/rules/) · [CyberEDU](https://app.cyber-edu.co/competition/security-challenge-2026) · [Discord](https://discord.gg/AkkWYX6mdf)
- `picanthon-cyberseguridad-2026` — Portada, FAQ, inscripción y formulario de equipos mantienen 12/12 de 09:00 a 21:00 ART en Fardo House, Buenos Aires; postulación conjunta de tres integrantes, evaluación y disponibilidad presencial completa. Universidad y empresa son opcionales. El FAQ dice literalmente «la inscripción está abierta.». Sin costo o cierre publicados ni confirmación de admisión del equipo; no se interpreta el fin de la jornada como cierre de inscripción. [Portada y FAQ](https://picanthon-cyber.vercel.app/) · [Inscripción](https://picanthon-cyber.vercel.app/inscripcion) · [Formulario](https://picanthon-cyber.vercel.app/inscripcion/equipo)

```json
{
  "events": [
    {
      "id": "cyberslayer-ctf-2027",
      "name": "CyberSlayer CTF 2027 — Qualifier",
      "start": "2027-01-21T13:00:00.000Z",
      "url": "https://cyberslayer.ctf7.com/",
      "verified_by": [
        "oficial"
      ],
      "registration_deadline": "2027-01-18T01:00:50Z",
      "prizes": "INR 45.000: 1.º 20.000, 2.º 15.000 y 3.º 10.000; certificados de participación.",
      "description": "La convocatoria oficial en Unstop precisa cierre el 18/01/2027 a las 01:00 UTC (17/01 a las 22:00 ART); el texto alternativo de la imagen del evento publica 2027-01-18T06:30:50+05:30, conservado como 01:00:50Z. Esto corrige la mención del 21/01 sin hora en la ficha de CTF7 y en la descripción anterior: el registro obligatorio por Unstop cierra antes. Cada integrante debe crear además su propia cuenta CTF7 antes de formar equipo de hasta tres. Se preservan las fechas del clasificatorio, confirmadas por Unstop y la ficha anfitriona. La final online de doce horas está anunciada para el 05/02 a las 13:00 UTC hasta el 06/02 a las 01:00 UTC, solo para clasificados. El portal prohíbe compartir flags, pistas o soluciones, hacer trampas y atacar la plataforma. El guidebook de Unstop requiere login para descargar. La FAQ sigue orientada a participantes de India y no confirma admisión desde Argentina; se conserva la evaluación dudosa existente."
    },
    {
      "id": "questcon-ctf-2027",
      "name": "QUESTCON CTF 2027",
      "start": "2027-01-23T04:30:00.000Z",
      "url": "https://questcon.ctf7.com/",
      "verified_by": [
        "oficial"
      ],
      "description": "Se reemplaza la ficha anfitriona por el portal oficial del evento, ya legible. Mantiene Jeopardy online público de 24 horas, participación internacional y equipos de uno a cinco, incluso en solitario. El acceso a la consola de participación requiere autenticación en CTF7. La convocatoria sigue indicando cierre el 22/01/2027, sin hora ni zona: no se deduce registration_deadline con hora. Discord público muestra solo la invitación y requiere cuenta para leer canales. No se modifican las fechas existentes."
    },
    {
      "id": "nullorigin-ctf-qualifier-2027",
      "name": "NullOrigin CTF Qualifier 2027: Space Edition",
      "start": "2027-02-27T04:30:00.000Z",
      "url": "https://cyberhx.com/events/beyond-the-earth",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "team_size": "1–4; cambios de integrantes hasta dos veces por el capitán",
      "eligibility": "Estudiantes, profesionales y aficionados de cualquier país; plataforma desde 13 años, entre 13 y 18 con consentimiento del tutor; cumplís la edad y Argentina figura en el registro · para vos: sí",
      "description": "La FAQ confirma que el capitán puede agregar integrantes después y cambiar jugadores hasta dos veces. El formulario acepta Argentina y exige un solo equipo por email y una cuenta por jugador; compartir flags puede causar la expulsión del equipo. Los términos de CyberHx exigen al menos 13 años y consentimiento de tutor entre 13 y 18; con tu mayoría de edad confirmada y participación mundial explícita, la elegibilidad es sí. Prohíben ataques fuera del entorno, denegación de servicio y compartir soluciones o writeups durante la competencia sin permiso. Registro y juego gratuitos; no se publica cierre de inscripción. Se conserva el calendario del clasificatorio de doce horas del 27/02/2027 de 04:30 a 16:30 UTC."
    },
    {
      "id": "ehax-ctf-2027",
      "name": "EHAX CTF 2027",
      "start": "2027-02-27T06:30:00.000Z",
      "url": "https://ctf.ehax.in/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "description": "El reglamento oficial detalla una sola plantilla por jugador, sin límite de integrantes; prohíbe compartir flags, pistas o soluciones entre equipos, atacar plataforma o participantes, denegación de servicio, escaneo automatizado intensivo y fuerza bruta salvo indicación expresa del reto. La fuerza bruta del formulario de flags está prohibida y los writeups solo se publican después del evento. Se mantienen las fechas existentes, incluido el fin oficial del 28/02 a las 18:29 UTC. La portada sigue Coming soon, sin enlace de inscripción, costo o elegibilidad precisa publicados. Premios por anunciar; Discord requiere cuenta para leer anuncios."
    }
  ]
}
```

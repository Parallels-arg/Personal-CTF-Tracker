# CTF Deep Check — 2026-12-05

Usé un navegador real con JavaScript y pude leer **4 de las 8 portadas seleccionadas**: Pointer Overflow, Human vs Machine, Picanthon y Rawstrix. Además pude leer el formulario oficial de MITRE 2027 y el anuncio firmado del organizador de Leo en Codeforces. niteCTF falló por WebGL; DMOJ y la portada de MITRE permanecieron en verificación. El portal correcto de BackdoorCTF agotó el tiempo de navegación. Completé con lectura textual de MITRE, sus documentos y fichas existentes de CTFtime. No se enviaron formularios ni se completaron registros.

La rotación dejó **14 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver es `x3ctf-2026`, el **2026-12-05 a las 12:07:52 ART** por fin de pausa; `bi0sctf-2026`, `idkthectf-2026` y `pothloe-ctf-2026` retornan al mismo tiempo. Cola fijada el **05/12/2026 a las 11:58:25 ART**: esos retornos eran posteriores al corte. Se tomó la revisión procesada más reciente y sus novedades reemplazaron las pausas anteriores. Los eventos ya comenzados no se trataron como comienzos futuros dentro de siete días.

Había siete candidatos habilitados; se completó hasta ocho con `backdoorctf-2026`, el pausado revisado hace más tiempo (30/11), sin repetir revisiones de las últimas 24 horas. Orden final: `nitectf-2026`, `pointer-overflow-ctf-2026`, `human-vs-machine-01-2026`, `leos-20th-birthday-bash-2026`, `picanthon-cyberseguridad-2026`, `mitre-ectf-2027`, `rawstrix-ctf-2027`, `backdoorctf-2026`. niteCTF, Human vs Machine y Leo entraron por comienzo en los próximos siete días. Pointer Overflow se revisó solo por calendario y reglas. Picanthon, MITRE y Rawstrix ya estaban cargados en data/events.json; no se buscaron eventos nuevos.

- **Picanthon:** el oficial confirma sede, horario y candidatura de equipos de **tres integrantes**, evaluados en conjunto, con disponibilidad presencial toda la jornada. Universidad y empresa son campos opcionales. Costo y cierre siguen sin publicar. [Portada y FAQ](https://picanthon-cyber.vercel.app/) · [Inscripción](https://picanthon-cyber.vercel.app/inscripcion) · [Formulario de equipo](https://picanthon-cyber.vercel.app/inscripcion/equipo)
- **Rawstrix:** el sitio oficial ya carga y confirma gratuidad, acceso desde cualquier país, equipos de uno a cuatro y cierre del 24/01/2027 a las **15:29 ART**. Cada integrante debe registrarse; las credenciales se envían por correo. Se incorpora la confirmación oficial, sin cambiar las fechas. [Convocatoria, registro y reglas](https://rawstrix.com/ctf/) · [CTFtime](https://ctftime.org/event/3530/)
- **MITRE:** se detectó que el acuerdo y la documentación técnica enlazados siguen siendo 2026. No se aplican sus excepciones específicas a 2027. Tu elegibilidad permanece dudosa por asesor y acuerdo vigente pendientes. La fecha límite general es 31/01, sin hora; se omite un timestamp de cierre. [Portada, lectura textual](https://ectf.mitre.org/) · [Información para asesores](https://ectf.mitre.org/team-advisors/) · [Ficha 2027 para asesores](https://ectf.mitre.org/wp-content/uploads/2026/09/2027-eCTF-Advisor-Info-Sheet.pdf) · [Reglas aún de 2026](https://rules.ectf.mitre.org/)
- **Human vs Machine:** se restituye URL y verificación oficiales frente a la ficha de CTFtime de la carga actual. Se mantienen calendario y reglas de ayer; se retira del texto la cantidad de retos de Wave 1, que la portada ya no publica. [Portada](https://ctf.openpandora.tech/) · [Reglas](https://ctf.openpandora.tech/rules) · [Registro](https://ctf.openpandora.tech/register)

No se confirmaron cambios de fechas. Los overrides se usaron solo para seleccionar y ordenar, sin copiarse al JSON. Se conservan las fechas de data/events.json y se omiten los campos no confirmados. Esta revisión no acredita inscripción a ningún evento.

## Revisados sin cambios

- `nitectf-2026` — Portada en blanco y consola con «THREE.WebGLRenderer: Error creating WebGL context.». El sitemap devuelve HTTP 404; la lectura textual solo indica «You need to enable JavaScript to run this app.». Cryptonite no publica condiciones adicionales de esta edición; Discord muestra niteCTF '26 pero requiere cuenta para leer anuncios. Las redes previamente inaccesibles no se reintentaron. CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente. No se pudo revalidar hoy el antiguo aviso de apertura: «Registrations opening soon!», registrado en el informe del 1/12. Sin costo, cierre, tamaño de equipo ni elegibilidad precisa confirmados. [Portal](https://nitectf.cryptonitemit.in/) · [Organizador](https://cryptonitemit.in/) · [Discord](https://discord.com/invite/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `pointer-overflow-ctf-2026` — Portada y siete apartados de reglas conservan cierre el 6/12 a las 16:00 CST (**19:00 ART**), flags y contenido propios por equipo, posibles cierres anticipados de retos, plantillas, conducta, puntuación congelada de 50–500 con 10% de bonus de primera resolución, pistas secuenciales y compromisos de anunciar cambios. Sin modificaciones confirmadas respecto de la revisión del 1/12. No se buscaron condiciones adicionales de registro. [Portada](https://pointeroverflowctf.com/) · [Reglas](https://pointeroverflowctf.com/rules.html)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en «Performing security verification»; no se completó ningún control y la lectura textual tampoco fue accesible. El anuncio firmado de SanguineChameleon mantiene 11/12 a las 22:00 ART hasta 12/12 a las 22:00 ART, equipos de uno a diez, premios USD 512/256/128 y prohibición de IA generativa interactiva. CTFtime conserva la cuenta DMOJ compartida por equipo, bounty USD 64 por resolver completamente el problema T durante el concurso y carácter casual sin puntos globales. Sin cierre ni costo de inscripción confirmados; que DMOJ aloje el concurso gratis no acredita inscripción gratuita. [Concurso](https://dmoj.ca/contest/leo20) · [Anuncio del organizador](https://codeforces.com/blog/entry/158417) · [CTFtime](https://ctftime.org/event/3498/)
- `backdoorctf-2026` — El enlace oficial correcto, https://backdoor.infoseciitr.in/, agotó el tiempo de navegación y tampoco fue accesible mediante lectura textual o sitemap. El primer intento en backdoorctf.com falló con ERR_HTTP2_PROTOCOL_ERROR; no es el enlace oficial de la ficha y no se usa como fuente. InfoSecIITR y About describen el evento anual sin condiciones 2026; la exclusividad a estudiantes de IITR corresponde al club, no se aplica al CTF. Discord devuelve «Invite Invalid». CTFtime mantiene 19–20/12 de 09:00 a 09:00 ART, peso futuro pendiente y premios por anunciar. Sin cierre, costo, elegibilidad ni tamaño de equipo oficialmente confirmados. [Portal correcto](https://backdoor.infoseciitr.in/) · [Organizador](https://infoseciitr.in/) · [About](https://infoseciitr.in/about) · [CTFtime](https://ctftime.org/event/3472/)
- `mitre-ectf-2027` — **Dato pendiente de apertura; el evento también tiene correcciones en el JSON:** el formulario 2027 anuncia literalmente «an individual competitor registration form will be released in December». No da día ni hora; no se inventan. El formulario visible es de intención de equipo y corresponde al asesor, que debe estar afiliado a una institución educativa; no se avanzó declarando un rol del usuario. [Formulario oficial de equipos](https://forms.cloud.microsoft/pages/responsepage.aspx?id=SNwgxlAdUkmLOd9NVNdNgrF1CMYf_EVClmR-PFbsj-BUMEtHR1A4VUk5MkFROFFHN1VRMVg5MVQxRS4u&route=shorturl)

```json
{
  "events": [
    {
      "id": "human-vs-machine-01-2026",
      "name": "Human vs Machine 01",
      "start": "2026-12-05T18:00:00.000Z",
      "url": "https://ctf.openpandora.tech/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual; no es un sitio nuevo. Portada, reglas y formulario mantienen las fechas de data/events.json: del 5/12/2026 a las 18:00 UTC al 7/12 a las 06:00 UTC (5/12 15:00 ART a 7/12 03:00 ART). Siguen equipos de hasta seis, división definitiva al registrarse, flags compartidas o por equipo según el reto e informes para primeras resoluciones y podios que deciden títulos y certificados, sin bloquear puntajes. La portada ya no atribuye un número de retos a Wave 1; se conserva solo su apertura del sábado a las 10:00 PT y las otras tres oleadas anunciadas. Registro abierto sin cierre, costo ni requisitos geográficos precisos publicados."
    },
    {
      "id": "picanthon-cyberseguridad-2026",
      "name": "Picanthon Cyberseguridad 2026",
      "start": "2026-12-12T12:00:00.000Z",
      "url": "https://picanthon-cyber.vercel.app/",
      "verified_by": [
        "oficial"
      ],
      "team_size": "3 integrantes; postulación evaluada en conjunto",
      "eligibility": "Equipos de tres, sujetos a evaluación y disponibilidad presencial toda la jornada; admisión de tu equipo no confirmada · para vos: dudoso",
      "location": "presencial, Fardo House, Buenos Aires, Argentina",
      "description": "El portal oficial ya carga y confirma el 12/12/2026 de 09:00 a 21:00 ART, presencial en Fardo House, Buenos Aires; se conservan las fechas existentes. Se corrige el tamaño de equipo: el acceso público de inscripción pide equipos de tres, no simplemente hasta tres. El formulario solicita los datos de los tres integrantes, disponibilidad presencial durante toda la jornada y una motivación conjunta; indica que las candidaturas se evalúan como equipo. Universidad, empresa y LinkedIn o web son opcionales, por lo que no se deduce exclusividad universitaria. La jornada comprende formación, construcción de una tienda con mentores, auditoría de Faraday, corrección y presentación final. No publica costo, cierre ni otras restricciones precisas de edad o nacionalidad; no se envió ninguna postulación."
    },
    {
      "id": "mitre-ectf-2027",
      "name": "2027 Embedded Capture the Flag",
      "start": "2027-01-20T17:00:00.000Z",
      "url": "https://ectf.mitre.org/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "eligibility": "Estudiantes activos; ciudadanos o residentes permanentes de EE.UU. desde 13 años y la mayoría de extranjeros desde 18. Requiere asesor académico; asesor y acuerdo aplicable a 2027 sin confirmar · para vos: dudoso",
      "team_size": "sin límite; requiere asesor académico",
      "description": "La lectura textual oficial y el formulario 2027 confirman una convocatoria vigente, pero los enlaces Participant Agreement y Rules aún llevan al acuerdo y documentación de 2026; no se trasladan sus excepciones específicas a 2027. El registro de intención de equipo está reservado al asesor afiliado a una institución educativa; no exige conocer todavía la nómina de estudiantes. El formulario individual se anuncia para diciembre sin día exacto. La ficha para asesores 2027 admite docente o mentor adulto, mientras el formulario pide vinculación escolar: tu asesor y la admisión definitiva siguen sin confirmar. La portada fija el 31/01/2027 como último día de registro sin hora ni zona; no se inventa un timestamp. Se conservan las fechas existentes y las restricciones generales de edad, condición estudiantil y equipo. La ceremonia del 23/04 se confirma virtual. El navegador mantuvo la portada en verificación, pero el formulario público sí cargó."
    },
    {
      "id": "rawstrix-ctf-2027",
      "name": "Rawstrix CTF 2027",
      "start": "2027-01-26T04:30:00.000Z",
      "url": "https://rawstrix.com/ctf/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "registration_deadline": "2027-01-24T18:29:00.000Z",
      "fee": "gratis",
      "eligibility": "Abierto a participantes de cualquier país, estudiantes y profesionales",
      "team_size": "1 a 4 integrantes",
      "ctftime_rated": null,
      "description": "El sitio oficial ya es legible y confirma los datos antes obtenidos de CTFtime: online, gratuito, cualquier país, individual o equipos de hasta cuatro y 24 horas desde el 26/01/2027 a las 04:30 UTC. Se conservan las fechas existentes. El capitán registra el equipo y agrega hasta tres compañeros o comparte una invitación; todos deben registrarse antes del 24/01/2027 a las 23:59 IST, equivalente a 18:29 UTC y 15:29 ART. El formulario distingue estudiantes y profesionales, así que universidad o último centro cursado no supone exclusividad estudiantil. Se exige una sola plantilla por persona, no compartir flags ni soluciones, atacar solo los blancos asignados y no hacer fuerza bruta de envíos ni escaneo pesado salvo autorización del reto. Las credenciales se envían por correo antes del evento. Los ganadores deben responder en siete días para recibir premios. CTFtime mantiene el peso futuro pendiente."
    }
  ]
}
```

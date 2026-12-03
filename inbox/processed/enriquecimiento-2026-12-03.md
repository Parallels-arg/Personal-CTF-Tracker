# CTF Deep Check — 2026-12-03

Usé un navegador real con JavaScript y pude leer los 8 sitios oficiales seleccionados: x3CTF, TUCTF, bi0s, Human vs Machine, UofTCTF, LA CTF, Undutmaning y Shellmates. En bi0s solo quedó visible el portal de acceso y el primer paso de registro; UofT sigue mostrando la edición 2026 y Shellmates no confirma condiciones específicas de BSides 2026. También leí las reglas, FAQ y formularios públicos disponibles, las invitaciones de Discord y cuatro fichas existentes de CTFtime. No se enviaron formularios ni se crearon cuentas.

La rotación dejó **11 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver, según el corte de selección, es `idkthectf-2026`, el **2026-12-03 a las 12:07:35 ART** por fin de pausa; `pothloe-ctf-2026` y `gaian-space-perihelion-ctf-2027` retornan al mismo tiempo. Cola fijada el **03/12/2026 a las 12:01:19 ART**: ese retorno era posterior al corte y no se recalculó la cola durante la investigación. Se usó la revisión procesada más reciente de cada evento, reemplazando las pausas anteriores cuando esa revisión tuvo novedades.

Había cuatro candidatos habilitados. x3CTF, TUCTF, bi0s y Human vs Machine entraron por su inicio en los próximos siete días. Se completó hasta ocho con los pausados revisados hace más tiempo: UofTCTF, LA CTF y Undutmaning (29/11), y BSides Algiers (30/11), en ese orden. Ninguno del relleno había sido revisado en las últimas 24 horas. Orden final: `x3ctf-2026`, `tuctf-2026`, `bi0sctf-2026`, `human-vs-machine-01-2026`, `uoftctf-2027`, `la-ctf-2027`, `undutmaning-2027`, `bsides-algiers-2026-ctf`. Solo se investigaron eventos existentes.

- **bi0s:** el portal oficial volvió a cargar después de los errores DNS documentados. Se recupera su URL y verificación oficial; el formulario público solo pide correo para continuar. No permite confirmar condiciones del evento sin avanzar en el acceso. [Portal oficial](https://ctf.bi0s.in/) · [CTFtime](https://ctftime.org/event/3480/)
- **Human vs Machine:** se recuperan URL y verificación oficial frente a la ficha de CTFtime de la carga actual. La novedad es el enlace al Discord OpenPandora Arena, publicado en portada y reglas y confirmado en su invitación pública. Calendario y reglas de competición siguen iguales. [Portada](https://ctf.openpandora.tech/) · [Reglas](https://ctf.openpandora.tech/rules) · [Registro](https://ctf.openpandora.tech/register) · [Discord](https://discord.com/invite/Bw6W5kqCqC) · [CTFtime](https://ctftime.org/event/3519/)

No se confirmaron cambios de fechas ni nuevos cierres de inscripción. Los overrides se usaron solo para seleccionar y ordenar, sin copiarse al JSON. Se conservan los valores de fecha de data/events.json; los campos no confirmados se omiten. Esta revisión no acredita inscripción a ningún evento.

## Revisados sin cambios

- `x3ctf-2026` — Portada y desplegable de reglas conservan 4–6/12 de 15:00 a 15:00 ART, juego individual o por equipos con cuenta única. La política de IA sigue igual: agentes, chats, autocompletado, búsquedas con IA y modelos locales prohibidos; traducción, OCR y contenido pregenerado permitidos para los fines indicados. El aviso genérico de futuras precisiones no aporta un cierre de inscripción. Sin costo, cierre, elegibilidad precisa ni tope numérico de equipo publicados. Discord muestra la invitación de x3CTF 2026 y requiere cuenta para leer canales. [Portada y reglas](https://x3c.tf/)
- `tuctf-2026` — Portada, Rules, FAQ y registro conservan 4–6/12 de 15:00 a 15:00 ART, hasta cinco integrantes o juego individual, acceso abierto y ausencia de premios. La IA puede asistir, pero no resolver ni interactuar autónomamente con retos o infraestructura; los tickets deben escribirlos personas. El formulario público no publica costo ni cierre. Discord requiere cuenta para leer anuncios. No se confirmaron cambios. [Portada](https://tuctf.com/) · [Reglas](https://tuctf.com/rules/) · [FAQ](https://tuctf.com/faq/) · [Registro](https://ctfd.tuctf.com/register)
- `uoftctf-2027` — El sitio oficial aún corresponde a UofTCTF 2026 finalizado; sus reglas, FAQ y premios no se trasladan a 2027. La invitación específica de UofTCTF 2027 identifica el servidor, pero no expone anuncios sin cuenta. CTFtime conserva 8–10/01 de 21:00 a 21:00 ART y peso futuro pendiente. Sin costo, cierre, límite de equipo ni elegibilidad específica de 2027 confirmados por un sitio oficial de esa edición. [Sitio oficial, edición anterior](https://ctf.uoftctf.org/) · [Discord 2027](https://discord.com/invite/4mQP8Tk3JE) · [CTFtime](https://ctftime.org/event/3508/)
- `la-ctf-2027` — La portada mantiene 19–21/02 de 23:00 a 23:00 ART, división Open de cualquier país y sin límite de equipo, y UCLA para sus estudiantes de grado, hasta cuatro para premios. Sin costo ni cierre publicados. CTF Platform redirige a platform.2026.lac.tf y muestra «The CTF is over»: sus reglas y restricciones de premios pertenecen a la edición anterior. El RSVP presencial no confirma inscripción online; la sección LA CTF Mini también conserva referencias a 2026. Discord requiere cuenta para leer canales. [Portada](https://lac.tf/) · [Plataforma anterior](https://platform.2026.lac.tf/)
- `undutmaning-2027` — Portada, información, reglas y comunidad mantienen el regreso anunciado para el 19/03/2027 sin horario; persiste la discrepancia ya documentada frente al 20/03 cargado. No hay un nuevo horario oficial completo para resolverla. Las reglas generales permiten juego individual o equipos sin límite. La página del encuentro físico sigue fechada el 22/04/2026 y su registro cerrado no se aplica a 2027. Sin costo, cierre de inscripción ni confirmación geográfica de admisión desde Argentina. El widget de Discord muestra la comunidad, sin mensajes de sus canales. [Portada](https://undutmaning.se/) · [Reglas](https://undutmaning.se/rules) · [Información](https://undutmaning.se/info) · [Comunidad](https://undutmaning.se/community) · [Encuentro anterior](https://undutmaning.se/event)
- `bsides-algiers-2026-ctf` — Shellmates carga, pero su sección de eventos y menú CTF no publican una convocatoria ni condiciones específicas de BSides 2026; la tarjeta de BSides sigue siendo de 2023. La invitación Shellmates Community requiere cuenta para leer anuncios. CTFtime conserva 17/12 a las 16:00 ART hasta 19/12 a las 04:00 ART, online y presencial, con presencial reservado a equipos argelinos y peso futuro pendiente. Sin cierre, costo ni tamaño de equipo oficialmente confirmados. La descripción del club como comunidad universitaria no se interpreta como requisito del CTF. [Organizador](https://shellmates.club/) · [Discord](https://discord.com/invite/nt7U5q8gtW) · [CTFtime](https://ctftime.org/event/3475/)

```json
{
  "events": [
    {
      "id": "bi0sctf-2026",
      "name": "bi0sCTF 2026",
      "start": "2026-12-05T05:00:00.000Z",
      "url": "https://ctf.bi0s.in/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "ctftime_rated": null,
      "description": "El portal oficial enlazado por el organizador en CTFtime vuelve a cargar, a diferencia del error DNS de las revisiones anteriores. Muestra la marca bi0sCTF, acceso mediante usuario o correo y una pestaña Register que solicita correo para continuar mediante Traboda. Esto confirma la disponibilidad del portal, pero no permite verificar públicamente las reglas ni las condiciones de inscripción del evento: no se publica cierre, costo, tamaño de equipo ni elegibilidad precisa. No se creó una cuenta ni se completó el registro. Se conservan las fechas de data/events.json, coincidentes con CTFtime: del 5/12/2026 a las 05:00 UTC al 6/12 a las 17:00 UTC (02:00 a 14:00 ART); no fueron reconfirmadas por un calendario oficial visible. CTFtime mantiene el peso futuro pendiente."
    },
    {
      "id": "human-vs-machine-01-2026",
      "name": "Human vs Machine 01",
      "start": "2026-12-05T18:00:00.000Z",
      "url": "https://ctf.openpandora.tech/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "ctftime_rated": null,
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual. La portada y las reglas incorporan el Discord oficial OpenPandora Arena: https://discord.gg/Bw6W5kqCqC, para anuncios, búsqueda de equipo y ayuda durante el evento; la invitación pública identifica el servidor, pero sus canales requieren acceso. Portada, reglas y formulario mantienen registro abierto, equipos de hasta seis y los niveles Pure Human, Cyborg y Pure Program, elegidos de manera definitiva al registrarse. Siguen los archivos y flags propios por equipo y los informes de resolución para primeras resoluciones y podios. El oficial confirma el calendario ya cargado: 5/12/2026 a las 18:00 UTC hasta 7/12 a las 06:00 UTC (5/12 15:00 ART a 7/12 03:00 ART); no se cambian las fechas. No se publican cierre de inscripción, costo ni condiciones geográficas precisas. CTFtime mantiene el peso futuro pendiente."
    }
  ]
}
```

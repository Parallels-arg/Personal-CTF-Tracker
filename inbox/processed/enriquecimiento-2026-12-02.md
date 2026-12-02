# CTF Deep Check — 2026-12-02

Usé un navegador real con JavaScript y pude leer 6 de los 8 sitios oficiales seleccionados: x3CTF, TUCTF, Human vs Machine, idktheCTF, pothloe y GaianSpace. bi0s y su sitemap devolvieron «Error 1016 — Origin DNS error». DMOJ permaneció en «Performing security verification», sin completar el control; la lectura textual tampoco fue accesible. Como alternativas leí el sitio institucional de bi0s, el anuncio del organizador de Leo en Codeforces y las fichas existentes de CTFtime. No se enviaron formularios ni se crearon cuentas.

La rotación dejó 11 eventos finalmente fuera de la cola después de aplicar excepciones y relleno. El próximo en volver es `nitectf-2026`, el 2026-12-04 a las 09:00:00 ART por la excepción de comienzo en los próximos siete días, antes de que venza su pausa. Cola fijada el 02/12 a las 12:03:04 ART. Había seis candidatos habilitados; se completó hasta ocho con Leo (última revisión 28/11) y GaianSpace (29/11), los pausados revisados hace más tiempo. Ninguno del relleno fue revisado en las últimas 24 horas. x3CTF, TUCTF y bi0s entraron pese a la pausa por su comienzo próximo; Human vs Machine ya estaba en data/events.json y se revisó por primera vez. No se buscaron eventos nuevos.

- **Human vs Machine:** el oficial ya carga y confirma las fechas existentes, hasta seis integrantes y registro abierto. El nivel Pure Human / Cyborg / Pure Program queda fijo al registrarse; hay flags y archivos propios por equipo e informes de resolución obligatorios para primeras resoluciones y podios. No publica costo, cierre ni condiciones geográficas precisas. [Portada](https://ctf.openpandora.tech/) · [Reglas](https://ctf.openpandora.tech/rules) · [Registro](https://ctf.openpandora.tech/register) · [CTFtime](https://ctftime.org/event/3519/)
- **idktheCTF y pothloe:** se recuperan sus URL y verificaciones oficiales frente a los enlaces de CTFtime de la carga actual. No es un descubrimiento nuevo ni un cambio de calendario. [idktheCTF](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [pothloe](https://pothloe.cc/)
- **GaianSpace:** los términos ya completan la cláusula de disputas con leyes de Hungría y tribunales de Budapest. No se interpreta como restricción geográfica para competir; calendario, cierre y elegibilidad siguen iguales. [Términos](https://gaian.space/ctf/terms/) · [Reglas](https://gaian.space/ctf/rules/) · [Registro](https://gaian.space/ctf/signup/)

No se confirmaron cambios de fechas ni nuevos cierres de inscripción. Los overrides se usaron solo para seleccionar y ordenar, sin copiarse al resultado. Se conservaron los valores de data/events.json salvo los datos confirmados que se detallan. Esta revisión no acredita inscripción a ningún evento.

## Revisados sin cambios

- `x3ctf-2026` — Portada y desplegable de reglas mantienen 4–6/12 de 15:00 a 15:00 ART, individual o equipo con cuenta única. Se conserva la política de IA ya documentada: chats, agentes, autocompletado, búsquedas con IA y modelos locales prohibidos; traducción, OCR y contenido pregenerado permitidos solo para sus fines indicados. Sigue el aviso genérico de futuras precisiones y posibles cambios antes del inicio. No se publica costo, cierre, elegibilidad precisa ni tope numérico de equipo. Discord requiere cuenta. [Portada y reglas](https://x3c.tf/)
- `tuctf-2026` — Portada, FAQ, reglas y registro mantienen 4–6/12 de 15:00 a 15:00 ART, hasta cinco integrantes o juego individual y acceso abierto a cualquiera, sin premios. IA como asistencia permitida; resolución e interacción autónomas prohibidas y tickets escritos por personas. Formulario público sin costo ni cierre publicados; Discord exige cuenta para leer anuncios. Sin cambios confirmados. [Portada](https://tuctf.com/) · [FAQ](https://tuctf.com/faq/) · [Reglas](https://tuctf.com/rules/) · [Registro](https://ctfd.tuctf.com/register)
- `bi0sctf-2026` — Portal y sitemap devolvieron «Error 1016 — Origin DNS error». El sitio institucional sigue enlazando un CTF de reclutamiento diferente, que no se incorpora. El acceso a la red oficial había quedado bloqueado en revisiones anteriores y no se reintentó. CTFtime mantiene 5/12 a las 02:00 ART hasta 6/12 a las 14:00 ART, online y peso futuro pendiente; sin cierre, costo, elegibilidad precisa ni equipo confirmados. [Portal](https://ctf.bi0s.in/) · [Organizador](https://bi0s.in/) · [CTFtime](https://ctftime.org/event/3480/)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en «Performing security verification» y no se completó el control; la lectura textual falló. El anuncio firmado por SanguineChameleon en Codeforces conserva 11/12 a las 22:00 ART hasta 12/12 a las 22:00 ART, equipos de uno a diez y prohibición de IA generativa interactiva. CTFtime mantiene una cuenta DMOJ compartida por equipo, premios USD 512/256/128, bounty USD 64 al primero que resuelva por completo el problema T y clasificación casual sin puntos globales. Que DMOJ aloje el concurso gratis no confirma por sí solo la gratuidad de inscripción. No se confirmó costo ni cierre. [Página del concurso](https://dmoj.ca/contest/leo20) · [Anuncio del organizador](https://codeforces.com/blog/entry/158417) · [CTFtime](https://ctftime.org/event/3498/)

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
      "team_size": "hasta 6 integrantes",
      "ctftime_rated": null,
      "description": "El portal oficial ya es legible y confirma Human vs Machine 01, pese a que la cabecera de navegación conserva otro nombre. Se mantienen las fechas de data/events.json: del 5/12/2026 a las 18:00 UTC al 7/12 a las 06:00 UTC (5/12 15:00 ART a 7/12 03:00 ART), 36 horas online. Portada, reglas y formulario confirman tres niveles: Pure Human sin IA en retos; Cyborg con capitán humano que decide y ejecuta, con ayuda de IA; Pure Program completamente automatizado y declarado. El formulario advierte que el nivel es definitivo al registrarse y no se puede cambiar ni antes del evento. Cada nivel tiene registros propios y premios equivalentes; el equipo de la casa queda excluido de premios y récords. Cada equipo recibe archivos y flags propios, y se prohíbe la ayuda de terceros. El primer equipo que resuelve un reto debe presentar un informe breve; los equipos del podio, uno por cada reto resuelto. Registro abierto con usuario, correo, contraseña y nivel declarado; no se publican costo, cierre ni restricciones geográficas precisas. CTFtime mantiene el peso futuro pendiente."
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
      "ctftime_rated": null,
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual. Portada y formulario público cargan y permiten un equipo de una persona para jugar solo. Las reglas siguen prohibiendo atacar infraestructura, forzar flags y compartir soluciones; no se publica costo, cierre ni elegibilidad precisa. La portada permanece en Starts: Not set / Ends: Not set y la etiqueta live no se interpreta como cambio de fechas. Se conservan las fechas de data/events.json y los premios ya registrados, coincidentes con CTFtime; su peso futuro sigue pendiente. No es un nuevo descubrimiento del sitio."
    },
    {
      "id": "pothloe-ctf-2026",
      "name": "pothloe CTF 2026",
      "start": "2026-12-27T20:00:00.000Z",
      "url": "https://pothloe.cc/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "ctftime_rated": null,
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual; las condiciones siguen iguales. El sitio mantiene participación online abierta a todos, equipos sin límite y prohibición de IA, con premios por anunciar solo para equipos presenciales en 40C3 y ubicación de la assembly pendiente. Se conservan las fechas del 27–29/12/2026 de 20:00 a 20:00 UTC (17:00 ART). Sin costo ni cierre de inscripción publicados; Discord requiere cuenta para leer anuncios. CTFtime mantiene el peso futuro pendiente."
    },
    {
      "id": "gaian-space-perihelion-ctf-2027",
      "name": "GaianSpace Perihelion CTF 2027",
      "start": "2027-01-02T18:00:00.000Z",
      "url": "https://gaian.space/ctf/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "description": "Los términos de uso oficiales ahora especifican, en Dispute Resolution, que las disputas no resueltas por negociación se rigen por las leyes de Hungría y la jurisdicción exclusiva de los tribunales de Budapest. Se registra esa condición publicada, sin inferir una nueva restricción de admisión. Portada, registro y reglas mantienen 2–3/01/2027 de 18:00 a 18:00 UTC (15:00 ART), cierre de inscripción del 30/12/2026 a las 18:00 UTC (15:00 ART), equipos de uno a tres y participación mundial sujeta a normativa local para mayores de 18 años o con consentimiento parental. Se conservan las fechas y la elegibilidad personal ya registradas. No se publica costo. Siguen el envío manual de flags, la espera de un minuto tras un fallo y el premio al writeup de categoría completa, a enviar tras el cierre y hasta el 10/01/2027 a las 18:00 UTC."
    }
  ]
}
```

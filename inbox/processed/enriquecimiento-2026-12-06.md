# CTF Deep Check — 2026-12-06

Usé un navegador real con JavaScript y pude leer **5 de los 8 sitios oficiales seleccionados**: x3CTF, Picanthon, idktheCTF, pothloe y ASIS; este último sigue mostrando el clasificatorio anterior y material de otra convocatoria. También leí el anuncio firmado del organizador de Leo en Codeforces y los sitios institucionales de Cryptonite y bi0s. niteCTF quedó en blanco por WebGL; bi0s y DMOJ permanecieron en verificación. Se consultaron las alternativas textuales y seis fichas existentes de CTFtime. No se enviaron formularios ni se crearon cuentas.

La rotación dejó **14 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver, según el corte, es `human-vs-machine-01-2026`, el **2026-12-06 a las 12:04:37 ART** por fin de pausa; `mitre-ectf-2027` y `rawstrix-ctf-2027` retornan al mismo tiempo. Cola fijada el **06/12/2026 a las 12:01:12 ART**: esos retornos eran posteriores al corte usado para seleccionar y no se recalculó la cola durante la investigación. Se tomó la revisión procesada más reciente de cada evento, reemplazando las pausas anteriores cuando hubo novedades.

Había siete candidatos habilitados; se completó hasta ocho con `asis-ctf-finals-2026`, el pausado revisado hace más tiempo (30/11). Ningún evento del relleno fue revisado en las últimas 24 horas. Orden final: `x3ctf-2026`, `nitectf-2026`, `bi0sctf-2026`, `leos-20th-birthday-bash-2026`, `picanthon-cyberseguridad-2026`, `idkthectf-2026`, `pothloe-ctf-2026`, `asis-ctf-finals-2026`. niteCTF, Leo y Picanthon entraron por comienzo en los próximos siete días; los eventos ya comenzados no se trataron como comienzos futuros. Solo se revisaron eventos existentes.

- **x3CTF — regla importante:** exige enviar writeups por Discord dentro de los **30 minutos de cada resolución** para figurar en el leaderboard oficial. Mantiene cierre hoy, **6/12 a las 15:00 ART**, y prohibición de IA. La nueva interfaz permite consultar las reglas desde la aplicación x3CTF, sección About. [Sitio oficial y reglas](https://x3c.tf/)
- **Picanthon:** se corrige el fin que volvió a quedar igual al inicio. Portada y formulario confirman **12/12 de 09:00 a 21:00 ART**, por lo que end corresponde al **13/12 a las 00:00 UTC**. No cambió la jornada anunciada; se repara el dato del repositorio. Siguen equipos de tres evaluados en conjunto, sin costo ni cierre publicados. [Portada y FAQ](https://picanthon-cyber.vercel.app/) · [Formulario](https://picanthon-cyber.vercel.app/inscripcion/equipo)
- **idktheCTF:** ahora muestra estado upcoming, fechas y cuenta regresiva. La zona de sus fechas visibles no está rotulada, así que no se modifican las fechas ISO existentes ni sus segundos. Se recupera la URL oficial. [Portada](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [CTFtime](https://ctftime.org/event/3429/)
- **pothloe:** se restituyen URL y verificación oficiales frente a CTFtime en la carga actual. Condiciones y calendario siguen iguales. [Oficial](https://pothloe.cc/) · [CTFtime](https://ctftime.org/event/3516/)

No se confirmaron nuevos cierres de inscripción. Los overrides se usaron solo para seleccionar y ordenar, sin copiarse al JSON. Se conservan las fechas de data/events.json salvo la corrección oficial de end de Picanthon; no se modifica su inicio. Esta revisión no acredita inscripción a ningún evento.

## Revisados sin cambios

- `nitectf-2026` — Portada en blanco y consola con «Error creating WebGL context.». El sitemap devuelve HTTP 404; la lectura textual solo dice «You need to enable JavaScript to run this app.». Cryptonite no publica condiciones adicionales de esta edición. Discord niteCTF '26 requiere cuenta para leer anuncios; las redes previamente inaccesibles no se reintentaron. CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente. El aviso antiguo «Registrations opening soon!» no pudo revalidarse hoy; no se inventa fecha. Sin costo, cierre, equipo ni requisitos precisos confirmados. [Portal](https://nitectf.cryptonitemit.in/) · [Organizador](https://cryptonitemit.in/) · [Discord](https://discord.com/invite/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `bi0sctf-2026` — Portal y sitemap permanecieron en «Performing security verification»; no se completó ningún control. La lectura textual tampoco fue accesible. El sitio institucional solo enlaza un CTF de reclutamiento diferente, que no se incorpora; las redes antes inaccesibles no se reintentaron. CTFtime mantiene 5/12 a las 02:00 ART hasta 6/12 a las 14:00 ART. Ahora muestra el peso futuro sujeto a votación pública, sin permitir confirmar todavía si sumará puntos; no se interpreta el acceso a tareas/writeups como cambio del calendario. Sin cierre, costo, elegibilidad ni equipo confirmados oficialmente. [Portal](https://ctf.bi0s.in/) · [Organizador](https://bi0s.in/) · [CTFtime](https://ctftime.org/event/3480/)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en «Performing security verification» y su lectura textual no fue accesible. El anuncio firmado de SanguineChameleon conserva 11/12 a las 22:00 ART hasta 12/12 a las 22:00 ART, equipos de uno a diez, premios USD 512/256/128 y prohibición de IA generativa interactiva. CTFtime mantiene cuenta DMOJ compartida por equipo, bounty USD 64 por resolver completamente el problema T durante el concurso y carácter casual sin puntos globales. No se confirmó costo ni cierre; alojamiento gratuito en DMOJ no acredita inscripción gratuita. [Concurso](https://dmoj.ca/contest/leo20) · [Anuncio oficial](https://codeforces.com/blog/entry/158417) · [CTFtime](https://ctftime.org/event/3498/)
- `asis-ctf-finals-2026` — Portada, registro y anuncios siguen identificando ASIS CTF Quals 2026 de agosto. Las reglas dicen literalmente «Registration will be open until the end of the game.» y limitan equipos a cuatro, pero no confirman su aplicación a la final de diciembre. La FAQ además describe Tech Olympics, con clasificatorio en septiembre y final presencial en Irán en octubre: no se traslada su admisión abierta ni clasificación a este evento. Discord muestra ASIS CTF y requiere cuenta para leer anuncios. CTFtime conserva la final online del 27–28/12 de 11:00 a 11:00 ART y peso futuro pendiente. Costo, cierre, equipo y acceso abierto o clasificación previa de esta final siguen sin confirmar. [Portada anterior](https://asisctf.com/) · [Reglas](https://asisctf.com/rules) · [FAQ](https://asisctf.com/faq) · [Registro anterior](https://asisctf.com/register) · [Anuncios](https://asisctf.com/announcements) · [CTFtime](https://ctftime.org/event/3062/)

```json
{
  "events": [
    {
      "id": "x3ctf-2026",
      "name": "x3CTF 2026",
      "start": "2026-12-04T18:00:00.000Z",
      "url": "https://x3c.tf/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "end": "2026-12-06T18:00:00.000Z",
      "description": "El reglamento público incorpora Submit writeups: para aparecer en el leaderboard oficial hay que enviar los writeups por Discord dentro de los 30 minutos de cada resolución. La nueva interfaz permite leerlo en la aplicación x3CTF, sección About. Se conservan inicio y fin ya cargados, confirmados allí: del 4/12/2026 a las 18:00 UTC al 6/12 a las 18:00 UTC (15:00 ART). Siguen la cuenta única por equipo, la cuenta personal adicional sin enviar flags, los destinos autorizados de retos y la prohibición detallada de IA. El registro público de authentik carga, sin cierre, costo, elegibilidad precisa ni límite numérico de equipo publicados. No se inició sesión ni se creó cuenta."
    },
    {
      "id": "picanthon-cyberseguridad-2026",
      "name": "Picanthon Cyberseguridad 2026",
      "start": "2026-12-12T12:00:00.000Z",
      "url": "https://picanthon-cyber.vercel.app/",
      "verified_by": [
        "oficial"
      ],
      "end": "2026-12-13T00:00:00.000Z",
      "description": "Se corrige end, que volvió a quedar igual a start en data/events.json. La portada y el formulario oficial confirman el sábado 12/12/2026 de 09:00 a 21:00 ART: inicio 2026-12-12T12:00:00Z y finalización 2026-12-13T00:00:00Z. El inicio se conserva. Siguen la postulación evaluada de equipos de tres integrantes, disponibilidad presencial toda la jornada en Fardo House, universidad y empresa opcionales y registro abierto. No se publican costo ni cierre de inscripción; el final de la jornada no se interpreta como límite de registro."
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
      "end": "2026-12-28T04:59:00.000Z",
      "ctftime_rated": null,
      "description": "Se restituyen URL y verificación oficiales frente a CTFtime en la carga actual. La portada ya no dice live ni Starts: Not set / Ends: Not set: muestra upcoming, calendario y cuenta regresiva. El texto visible indica inicio 12/25/2026 8:00:00 PM y fin 12/27/2026 11:59:59 PM, sin rotular zona horaria; por eso no se convierten esos textos a una nueva fecha ISO ni se ajustan segundos. Se conservan exactamente inicio y fin de data/events.json, coincidentes con la ficha de CTFtime a precisión de minutos. Portada y registro público mantienen equipo de una persona para jugar solo y reglas contra ataques a infraestructura, fuerza bruta de flags y compartir soluciones. No se publican costo, cierre de inscripción ni elegibilidad precisa. El peso futuro de CTFtime sigue pendiente."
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
      "end": "2026-12-29T20:00:00.000Z",
      "ctftime_rated": null,
      "description": "Se restituyen URL y verificación oficiales frente a la ficha de CTFtime de la carga actual; no es un nuevo descubrimiento ni una modificación de condiciones. El sitio conserva 27–29/12/2026 de 20:00 a 20:00 UTC (17:00 ART), acceso online abierto a todos, equipos de cualquier tamaño y prohibición de IA. Premios por anunciar solo para equipos presenciales en 40C3 y ubicación de la assembly pendiente. Sin costo ni cierre de inscripción publicados; Discord requiere cuenta para leer anuncios. Se preservan inicio y fin de data/events.json, coincidentes con el oficial y CTFtime; el peso futuro sigue pendiente."
    }
  ]
}
```

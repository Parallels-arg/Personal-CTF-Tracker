# CTF Deep Check — 2026-11-30

Usé un navegador real con JavaScript y pude leer 6 de los 8 sitios oficiales seleccionados: x3CTF, TUCTF, idktheCTF, pothloe, Shellmates y ASIS. Los dos últimos no confirman las condiciones de las ediciones seleccionadas. bi0sCTF y su sitemap devolvieron «Error 1016 — Origin DNS error»; BackdoorCTF y su sitemap devolvieron «Connection timed out Error code 522». También leí los sitios institucionales de bi0s e InfoSecIITR y las fichas de respaldo de CTFtime.

La rotación dejó 10 eventos finalmente fuera de la cola después de aplicar excepciones y relleno. El próximo en volver es `the-final-exploit-ctf-2026-quals`, el 2026-11-30 a las 12:06:47 ART por fin de pausa. Cola fijada el 30/11 a las 11:59:00 ART: ese retorno es posterior al corte de selección. Había cinco candidatos habilitados; se completó hasta ocho con BSides Algiers, BackdoorCTF y ASIS Finals, los pausados con revisión más antigua (23/11), ordenados por inicio para resolver el empate. Ninguno de los tres fue revisado en las últimas 24 horas. x3CTF, TUCTF y bi0s entraron por la excepción de comienzo en los próximos siete días. Se usó la revisión más reciente de cada evento, sin conservar pausas de revisiones anteriores.

- **x3CTF:** al desplegar «more details» ya se puede leer la política detallada de IA, basada en ECSC: prohíbe chats, agentes y modelos locales; admite traducción, OCR y contenido pregenerado bajo condiciones. Se corrige el resumen anterior que solo decía que estaba pendiente. La portada conserva ese aviso genérico y advierte que puede cambiar las reglas. [Portada y reglas](https://x3c.tf/)
- **idktheCTF:** el anuncio del organizador confirma premios de 5/4/3/2/1 dominios .xyz para los cinco primeros, además de una bolsa monetaria todavía por anunciar. Se recupera su URL oficial frente a la carga actual. [Sitio](https://ctf.idktheflag.sh/) · [Registro](https://ctf.idktheflag.sh/register) · [Anuncio en CTFtime](https://ctftime.org/event/3429/)
- **pothloe:** se restituyen su URL y verificación oficiales; las condiciones no cambiaron. [Sitio oficial](https://pothloe.cc/) · [CTFtime](https://ctftime.org/event/3516/)
- No se confirmaron nuevos cierres de inscripción ni cambios de fechas. Los overrides se usaron solo para seleccionar y ordenar y no se copiaron al resultado. Solo se revisaron eventos existentes; no se enviaron formularios ni se acredita inscripción a ninguno.

## Revisados sin cambios

- `tuctf-2026` — Portada, reglas, FAQ y registro mantienen 4–6/12 de 15:00 a 15:00 ART, hasta cinco integrantes o juego individual, abierto a cualquiera y sin premios. Se permiten asistentes de IA, pero no resolución ni interacción autónoma con retos o infraestructura; los tickets deben escribirlos personas. El registro de TUCTF26 sigue disponible sin costo ni cierre publicados. Discord requiere cuenta para leer anuncios. [Portada](https://tuctf.com/) · [Reglas](https://tuctf.com/rules/) · [FAQ](https://tuctf.com/faq/) · [Registro](https://ctfd.tuctf.com/register)
- `bi0sctf-2026` — Portal y sitemap fallaron con «Error 1016 — Origin DNS error». El sitio institucional solo enlaza un CTF de reclutamiento diferente, que no se incorpora. El enlace a la red oficial no pudo abrirse: el navegador informó ERR_HTTP_RESPONSE_CODE_FAILURE y no permitió observar esa página. Se pasó finalmente a CTFtime, que mantiene 5/12 a las 02:00 ART hasta 6/12 a las 14:00 ART y peso futuro pendiente. Sin cierre, costo, elegibilidad precisa ni tamaño de equipo confirmados. [Portal](https://ctf.bi0s.in/) · [Organizador](https://bi0s.in/) · [CTFtime](https://ctftime.org/event/3480/)
- `bsides-algiers-2026-ctf` — Shellmates carga, pero su sección Events y el menú CTF no ofrecen reglas ni inscripción de 2026; la ficha visible de BSides es de 2023. Discord muestra Shellmates Community y requiere cuenta para leer canales. CTFtime mantiene 17/12 a las 16:00 ART hasta 19/12 a las 04:00 ART y modalidad online/presencial, con presencial solo para equipos argelinos. No se confirmó cierre, costo ni tamaño de equipo. No se trasladan condiciones de ediciones anteriores. [Organizador](https://shellmates.club/) · [CTFtime](https://ctftime.org/event/3475/)
- `backdoorctf-2026` — Portal y sitemap devolvieron «Connection timed out Error code 522». InfoSecIITR y About describen su actividad anual, sin condiciones de esta edición; la restricción a estudiantes de IITR corresponde al club. El Discord anunciado en CTFtime sigue mostrando «Invite Invalid». CTFtime mantiene 19–20/12 de 09:00 a 09:00 ART y peso futuro pendiente, sin cierre, costo, elegibilidad ni límite de equipo confirmados. [Organizador](https://infoseciitr.in/) · [About](https://infoseciitr.in/about) · [CTFtime](https://ctftime.org/event/3472/)
- `asis-ctf-finals-2026` — Portada, noticias y formulario siguen identificados como ASIS CTF Quals 2026, del 29–30/08; las últimas noticias son de agosto. El FAQ mezcla Tech Olympics. Las reglas dicen literalmente «Registration will be open until the end of the game.», pero no hay evidencia para atribuir ese cierre ni el máximo de cuatro a la final de diciembre. El Discord ASIS exige cuenta para leer anuncios. CTFtime conserva la final online del 27–28/12 de 11:00 a 11:00 ART, con peso futuro pendiente. No se confirma costo ni si exige clasificación previa; no se toma el formulario antiguo como registro de la final. [Portada](https://asisctf.com/) · [Reglas](https://asisctf.com/rules) · [FAQ](https://asisctf.com/faq) · [Noticias](https://asisctf.com/announcements) · [Formulario antiguo](https://asisctf.com/register) · [CTFtime](https://ctftime.org/event/3062/)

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
      "description": "Se precisa la política de IA antes resumida como pendiente: el desplegable «more details» de las reglas oficiales ya adopta una política basada en ECSC. Prohíbe agentes, chats con LLM, autocompletado de código, resúmenes y búsquedas con IA y modelos locales. Permite traducción y OCR solo para su propósito, y contenido pregenerado, sin funciones interactivas de LLM. La misma página conserva el aviso genérico de que habrá más detalles y que las reglas pueden cambiar antes del comienzo; no se afirma que sean definitivas ni cuándo se agregó el desplegable. Se mantienen 4–6/12/2026 de 18:00 a 18:00 UTC (15:00 ART) y el uso de una única cuenta por equipo. No se publican cierre, costo ni límite numérico de integrantes."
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
      "prizes": "Bolsa monetaria por anunciar; puestos 1.º–5.º: 5, 4, 3, 2 y 1 dominios .xyz, respectivamente.",
      "description": "Se recuperan la URL y la verificación oficiales que la carga actual reemplazó por CTFtime. Portada y registro son legibles; permiten crear un equipo de una persona. El anuncio del organizador en CTFtime confirma ahora los premios en dominios .xyz: cinco al primer puesto, cuatro al segundo, tres al tercero, dos al cuarto y uno al quinto; la bolsa monetaria y otros premios siguen pendientes. También expresa rechazo a equipos totalmente autónomos. Las reglas públicas mantienen no atacar infraestructura, no forzar flags ni compartir soluciones. La portada permanece en Starts: Not set / Ends: Not set; su etiqueta live no confirma un cambio de calendario. Se conservan las fechas de data/events.json, coincidentes con CTFtime. No se confirman costo, cierre de inscripción ni condiciones precisas de elegibilidad. CTFtime mantiene el peso futuro pendiente."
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
      "description": "Se recuperan la URL y la verificación oficiales frente a la ficha de CTFtime que dejó la carga actual; no es un descubrimiento nuevo. El sitio confirma participación online abierta a todos, equipos de cualquier tamaño y prohibición de IA, con premios por anunciar reservados a equipos presenciales en 40C3. Se conservan las fechas del 27–29/12/2026 de 20:00 a 20:00 UTC (17:00 ART). La ubicación de la assembly sigue pendiente. No se publica costo, formulario ni cierre de inscripción; Discord requiere cuenta para leer canales. CTFtime mantiene el peso futuro pendiente."
    }
  ]
}
```

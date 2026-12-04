# CTF Deep Check — 2026-12-04

Usé un navegador real con JavaScript y pude leer **7 de los 8 sitios oficiales seleccionados**: x3CTF, TUCTF, bi0s, Human vs Machine, idktheCTF, pothloe y GaianSpace. bi0s solo expone acceso y el primer paso de registro. niteCTF quedó en blanco y su consola mostró «THREE.WebGLRenderer: Error creating WebGL context.»; el sitemap falló y la versión textual solo pide habilitar JavaScript. Leí como alternativas el sitio institucional de Cryptonite, su invitación pública de Discord y la ficha existente de CTFtime. No se enviaron formularios ni se crearon cuentas.

La rotación dejó **11 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver, según el corte de selección, es `pointer-overflow-ctf-2026`, el **2026-12-04 a las 12:08:25 ART** por fin de pausa. Cola fijada el **04/12/2026 a las 12:02:17 ART**: ese retorno era posterior al corte usado para seleccionar y no se recalculó la cola durante la investigación. Se tomó la revisión procesada más reciente de cada evento; una revisión con novedades reemplazó cualquier pausa anterior sin cambios.

Había ocho candidatos habilitados y se revisaron los ocho, sin relleno ni exclusiones adicionales por el máximo. x3CTF, niteCTF, TUCTF, bi0s y Human vs Machine entraron por la excepción de comienzo en los próximos siete días, incluso cuando correspondía pausa. Orden final: `x3ctf-2026`, `nitectf-2026`, `tuctf-2026`, `bi0sctf-2026`, `human-vs-machine-01-2026`, `idkthectf-2026`, `pothloe-ctf-2026`, `gaian-space-perihelion-ctf-2027`. Solo se investigaron eventos existentes.

- **x3CTF:** el reglamento ahora explicita los destinos válidos de retos y permite una cuenta personal adicional sin enviar flags cuando se compite en equipo. El calendario sigue 4–6/12 de 15:00 a 15:00 ART; la prohibición detallada de IA se mantiene. Registro público mediante authentik, sin cierre publicado. [Portada y reglas](https://x3c.tf/)
- **Human vs Machine:** las reglas distinguen flags por equipo y compartidas, aclaran el efecto de los informes sobre títulos y certificados, y agregan su canal de entrega. Hay cuatro oleadas de retos: 5/12 a las 15:00 y 21:00 ART, y 6/12 a las 15:00 y 21:00 ART, con 30, 25, 25 y 20 retos respectivamente. Cierre del evento: 7/12 a las 03:00 ART. La nueva sección House Programs ofrece herramientas manuales para todas las divisiones y espacio de trabajo por equipo. El nombre automatizado pasa de Pure Program a Pure Machine. La ausencia de premios en efectivo, ya cargada hoy por el Scout, queda confirmada en el oficial. [Portada](https://ctf.openpandora.tech/) · [Reglas](https://ctf.openpandora.tech/rules) · [Registro](https://ctf.openpandora.tech/register) · [Herramientas](https://tools.openpandora.tech/)
- **bi0s, idktheCTF y pothloe:** se restituyen las URL y verificaciones oficiales que la carga actual reemplazó por CTFtime. No son descubrimientos nuevos. bi0s sigue con un portal de acceso sin condiciones públicas completas; idktheCTF mantiene fechas sin configurar y pothloe conserva su convocatoria. [bi0s](https://ctf.bi0s.in/) · [idktheCTF](https://ctf.idktheflag.sh/) · [pothloe](https://pothloe.cc/)

No se confirmaron cambios de fechas ni nuevos cierres de inscripción. Los overrides se usaron solo para seleccionar y ordenar, sin copiarse al JSON. Se conservan los valores de fecha de data/events.json. Los campos no confirmados se omiten y esta revisión no acredita inscripción a ningún evento.

## Revisados sin cambios

- `nitectf-2026` — Portada en blanco por «THREE.WebGLRenderer: Error creating WebGL context.». El sitemap devolvió «net::ERR_HTTP_RESPONSE_CODE_FAILURE»; no pudo leerse y el navegador tampoco permitió observar la página interna de error. La versión textual devuelve «You need to enable JavaScript to run this app.». Cryptonite solo describe al organizador y sus iniciativas; la invitación niteCTF '26 requiere cuenta para leer anuncios. Las redes oficiales ya habían resultado inaccesibles en revisiones anteriores y no se reintentaron. CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente, sin costo, cierre, equipo ni restricciones precisas confirmados. El antiguo aviso de futura apertura no pudo revalidarse hoy, por lo que no se inventa una fecha. [Portal](https://nitectf.cryptonitemit.in/) · [Organizador](https://cryptonitemit.in/) · [Discord](https://discord.gg/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `tuctf-2026` — Portada, Rules, FAQ y formulario mantienen 4–6/12 de 15:00 a 15:00 ART, hasta cinco integrantes o juego individual, acceso abierto y ausencia de premios. La IA puede asistir, pero no resolver ni interactuar autónomamente con retos o infraestructura; los tickets deben escribirlos personas. Registro público sin costo ni cierre publicados. Discord requiere cuenta para leer anuncios; no se confirmaron cambios. [Portada](https://tuctf.com/) · [Reglas](https://tuctf.com/rules/) · [FAQ](https://tuctf.com/faq/) · [Registro](https://ctfd.tuctf.com/register)
- `gaian-space-perihelion-ctf-2027` — Portada, reglas, términos y registro conservan 2–3/01/2027 de 15:00 a 15:00 ART, cierre de inscripción del 30/12 a las 15:00 ART, equipos de uno a tres y participación mundial sujeta a normativa local, con 18 años o consentimiento parental. Argentina sigue disponible en el formulario. Los términos mantienen leyes de Hungría y tribunales de Budapest, novedad ya documentada el 2/12. Siguen envío manual de flags, espera de un minuto tras un fallo y premio al writeup de categoría completa, enviado después del evento y hasta el 10/01 a las 15:00 ART. No se publica costo. Sin novedades respecto de la última revisión. [Portada](https://gaian.space/ctf/) · [Reglas](https://gaian.space/ctf/rules/) · [Términos](https://gaian.space/ctf/terms/) · [Registro](https://gaian.space/ctf/signup/)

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
      "description": "Las reglas públicas ahora explicitan los destinos válidos de los retos: https://<UUID>.x3c.tf:1337, https://<UUID>.x3c.tf:31337 e instances.x3c.tf en puertos 30000–65535 TCP/UDP. Al jugar en equipo se permite además una cuenta personal, pero no enviar flags desde ella; se mantiene una sola cuenta para competir por equipo. Ya no aparece el aviso genérico de futuras precisiones observado en revisiones anteriores. Sigue la prohibición de IA, incluidos agentes, chats, autocompletado, búsqueda con IA y modelos locales; traducción, OCR y contenido pregenerado solo para sus fines permitidos. El botón Register lleva al formulario público de authentik, sin cierre, costo ni límite numérico de equipo publicados. Se conservan las fechas existentes, confirmadas en portada: 4–6/12/2026 de 18:00 a 18:00 UTC (15:00 ART)."
    },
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
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual. No es una recuperación nueva: el portal ya había vuelto a cargar el 3/12. Hoy sigue mostrando la marca bi0sCTF, acceso y una pestaña Register con correo y Get Started, mediante Traboda. Sin avanzar en el registro no hay reglas ni calendario públicos visibles; cierre, costo, elegibilidad y tamaño de equipo siguen sin confirmar. Se conservan las fechas de data/events.json, coincidentes con CTFtime: 5/12/2026 a las 05:00 UTC hasta 6/12 a las 17:00 UTC. CTFtime mantiene el peso futuro pendiente."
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
      "team_size": "hasta 6 integrantes",
      "prizes": "Título de categoría, récord y certificado; sin premios en efectivo",
      "description": "El oficial actualiza las reglas: solo los retos marcados per-team tienen flags únicas por equipo; los demás usan una flag compartida, y algunos conservan prefijos antiguos. Debe enviarse la flag completa con prefijo y llaves. Los informes de primera resolución y de todos los retos resueltos por equipos del podio deciden títulos y certificados, pero nunca bloquean una resolución ni su puntaje. Se presentan en https://tools.openpandora.tech/report con el acceso del evento. La división automatizada ahora se llama Pure Machine; la elección de nivel sigue siendo definitiva al registrarse. La portada anuncia cuatro oleadas: 5/12 a las 18:00 UTC (30 retos), 6/12 a las 00:00 UTC (25), 6/12 a las 18:00 UTC (25) y 7/12 a las 00:00 UTC (20). House Programs ofrece CyberChef, hashes, ayuda RSA y cuaderno como herramientas manuales para todas las divisiones; el espacio del equipo usa su acceso del evento y se borra al finalizar. Se confirma oficialmente que no hay premios en efectivo, sino título de categoría, récord y certificado; el equipo de la casa está excluido. Se restituyen URL y verificación oficiales. Registro abierto sin cierre ni costo publicados; se conservan las fechas existentes del 5/12 a las 18:00 UTC al 7/12 a las 06:00 UTC (5/12 15:00 a 7/12 03:00 ART)."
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
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual; no es un nuevo descubrimiento. Portada y formulario público cargan, pero el calendario permanece en Starts: Not set / Ends: Not set y la etiqueta live no confirma un cambio de fechas. El equipo de una persona permite jugar solo; siguen las reglas contra ataques a infraestructura, fuerza bruta de flags y compartir soluciones. Sin costo, cierre ni elegibilidad precisa publicados. Se conservan las fechas de data/events.json, coincidentes con CTFtime; su peso futuro sigue pendiente."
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
      "description": "Se restituyen la URL y verificación oficiales frente a la ficha de CTFtime de la carga actual; no se descubrió un sitio nuevo. El oficial mantiene 27–29/12/2026 de 20:00 a 20:00 UTC (17:00 ART), acceso online abierto a todos, equipos de cualquier tamaño y prohibición de IA. Los premios siguen por anunciar y limitados a equipos presenciales en 40C3; la ubicación de la assembly continúa pendiente. Sin costo ni cierre publicados. Discord requiere cuenta para leer anuncios. CTFtime mantiene el peso futuro pendiente."
    }
  ]
}
```

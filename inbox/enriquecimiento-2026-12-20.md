# CTF Deep Check — 2026-12-20

Usé un navegador real con JavaScript y pude leer **8 portales oficiales de eventos**, además del formulario separado de HackDay, invitaciones públicas de Discord y fichas de CTFtime. Se revisaron ocho eventos existentes: **cuatro con novedades y cuatro sin cambios**. BYPASS quedó en verificación de Cloudflare en su sitio principal y sitemap; la convocatoria oficial de AIT Pune en Unstop sí fue legible. No se enviaron formularios, crearon cuentas ni realizaron inscripciones.

La rotación dejó **18 eventos finalmente fuera de la cola**, después de aplicar excepciones y relleno. El próximo en volver es `pothloe-ctf-2026`, el **20/12/2026 a las 17:00 ART**, cuando su inicio entra en los próximos siete días, antes del fin de su pausa. Corte de selección: **20/12/2026 a las 11:59:08 ART**; no se recalculó la cola durante la investigación. Se consultaron los 57 informes procesados y se tomó la revisión más reciente de cada evento, con novedades o sin cambios.

Había siete habilitados; se completó con `nullorigin-ctf-qualifier-2027`, el pausado con revisión más antigua disponible fuera de las últimas 24 horas. Operación Carbón, idktheCTF, BYPASS y ASIS aplican la excepción de inicio en los próximos siete días. Todos los seleccionados carecen de estado en status.json; no hubo verificaciones de la categoría inscripto ni exclusiones adicionales por el máximo.

Orden final: `operacion-carbon-2026`, `idkthectf-2026`, `bypass-ctf-2026-27-qualifiers`, `asis-ctf-finals-2026`, `autoreply-ctf-2026`, `new-year-ctf-2027`, `hackday-2027-qualifications`, `nullorigin-ctf-qualifier-2027`. No se buscaron eventos nuevos.

- **BYPASS:** gratuidad confirmada en la convocatoria del organizador. Se mantiene el cierre del 25/12 a las 15:00 ART y la elegibilidad condicionada a identificación académica válida. El reglamento adjunto requiere login; no se atribuye su contenido al PDF. [Convocatoria oficial](https://unstop.com/hackathons/bypass-ctf-army-institute-of-technology-ait-pune-1850647) · [Versión textual leída en navegador](https://api.unstop.com/hackathons/bypass-ctf-army-institute-of-technology-ait-pune-1850647) · [Sitio en verificación](https://bypassctf.isdf.tech/) · [Sitemap en verificación](https://bypassctf.isdf.tech/sitemap.xml)
- **AutoReply:** se recuperó el sitio oficial y se verificaron premios y reglas, incluida prohibición total de asistencia de IA durante el torneo. El calendario explícito de 24 horas coincide con el repo; se documenta el texto contradictorio de seis horas sin alterar las fechas. Registro público sin costo ni cierre publicados. [Portada](https://autoreplypro.xyz/) · [Reglas](https://autoreplypro.xyz/rules) · [Registro](https://autoreplypro.xyz/register)
- **New Year:** portal oficial recuperado. La ficha limita a tres jugadores y el reglamento general a equipos de 1–3; CTFtime aún indica 1–5. Se conserva esa discrepancia y no se promete acceso para cinco integrantes. Unirse exige login; no hay cierre oficial verificable ni se inventa fecha. El canal oficial de Telegram devolvió “Site Unavailable. Unable to access this site.”. [Ficha oficial](https://ctf-spcs.mf.grsu.by/games/6) · [Reglas generales](https://ctf-spcs.mf.grsu.by/posts/ac1a5b09) · [About de la plataforma](https://ctf-spcs.mf.grsu.by/about) · [Canal oficial no accesible](https://t.me/s/beavers_zero) · [CTFtime](https://ctftime.org/event/3549)
- **HackDay:** cierre final confirmado el 29/01 a las 08:00 ART, con fecha recomendada del 24/01 a las 19:59 ART para validar matrícula antes del torneo. La documentación académica es obligatoria; se conserva la restricción estudiantil y mundial, pero no se da por acreditado el comprobante del usuario. About confirma gratuidad. [Inscripción y plazos](https://hackday.fr/en/the-challenge/register/) · [Formulario](https://register.hackday.fr/register) · [About](https://hackday.fr/en/about-the-hackday/) · [Challenge](https://hackday.fr/en/the-challenge/)

No se confirmaron cambios de fechas del torneo: se conservan exactamente los start de data/events.json y no se propone modificar end. Los overrides se usaron únicamente para selección y orden, incluida disponibilidad de registration_deadline, rotación y excepciones; no se copiaron a la salida. Se omiten datos sin respaldo oficial suficiente y no se afirma inscripción del usuario.

## Revisados sin cambios

- `operacion-carbon-2026` — Portada y registro legibles. Mantiene calendario del 25/12 a las 09:00 CET al 27/12 a las 23:59 CET, juego individual y premios PRO de 12/6/3 meses más libro, ya incorporados ayer. El registro está abierto pero no publica cierre ni costo; un formulario sin pago no acredita gratuidad. No se encontró ampliación geográfica oficial que permita cambiar la elegibilidad existente. [Portada](https://operacioncarbon.elhackeretico.com/) · [Registro](https://operacioncarbon.elhackeretico.com/registro)
- `idkthectf-2026` — Portada, reglas, premios y formulario conservan más de $39.800 de valor equivalente estimado, 78 premios, licencias Vulners y condiciones de patrocinadores ya revisadas el 18–19/12. No se vuelven a presentar como novedades. Continúa la asistencia de IA dirigida por una persona y la prohibición de acceso o resolución autónomos. No se publican costo, cierre ni elegibilidad general precisa; las fechas visibles siguen sin zona rotulada y se mantienen los ISO existentes, incluidos sus segundos. [Portada y reglas](https://ctf.idktheflag.sh/) · [Premios](https://ctf.idktheflag.sh/prizes) · [Registro](https://ctf.idktheflag.sh/register)
- `asis-ctf-finals-2026` — Sitio, Rules y News todavía pertenecen al clasificatorio de agosto; el FAQ describe Tech Olympics de septiembre/octubre. No se trasladan sus cuatro integrantes, apertura pública o inscripción hasta el fin del juego a la final de diciembre. La invitación Discord identifica ASIS CTF pero exige cuenta para leer los canales. CTFtime mantiene 27–28/12 de 14:00 a 14:00 UTC, premios por anunciar y peso futuro pendiente. Sin datos oficiales nuevos de esta final para costo, cierre, equipo o acceso por clasificación. [Portada anterior](https://asisctf.com/) · [Reglas anteriores](https://asisctf.com/rules) · [News](https://asisctf.com/announcements) · [FAQ de otra convocatoria](https://asisctf.com/faq) · [Discord](https://discord.gg/Dk5jB8v38M) · [CTFtime de la final](https://ctftime.org/event/3062/)
- `nullorigin-ctf-qualifier-2027` — Convocatoria, registro y Road to the Grand Finale mantienen clasificatoria online gratuita del 27/02 de 04:30 a 16:30 UTC, equipos de 1–4 y alcance mundial. No publican cierre de inscripción. Se mantiene la frase literal “Grand Finale date: announced soon on Discord”; no se inventa fecha de final ni se confunde con cierre de registro. La invitación pública CyberHx exige cuenta para leer anuncios. Clasificación regional y Argentina en Americas ya se revisaron el 12–13/12: sin novedades. [Convocatoria y FAQ](https://cyberhx.com/events/beyond-the-earth) · [Registro](https://cyberhx.com/beyond-the-earth?registrationform) · [Grand Finale](https://cyberhx.com/beyond-the-earth/grand-finale?region=americas) · [Discord](https://discord.gg/T3jDBWvFxE)

```json
{
  "events": [
    {
      "id": "bypass-ctf-2026-27-qualifiers",
      "name": "BYPASS CTF 2026–27 Qualifiers",
      "start": "2026-12-26T05:00:00.000Z",
      "url": "https://unstop.com/hackathons/bypass-ctf-army-institute-of-technology-ait-pune-1850647",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "fee": "gratis",
      "description": "La convocatoria oficial publicada por AIT Pune en Unstop muestra Free en su versión textual accesible en navegador; se confirma la gratuidad que faltaba. Mantiene cierre el 25/12/2026 a las 23:30 IST (18:00 UTC, 15:00 ART), inicio el 26/12 a las 10:30 IST y clasificatoria online de 36 horas: no se cambian start ni end. Continúan equipos de uno o dos y acceso mundial, con reglas generales para estudiantes universitarios, de posgrado o diploma e identificación académica válida; no se modifica la elegibilidad dudosa existente. El sitio principal y su sitemap permanecieron en verificación de Cloudflare tras esperar y una recarga. La ficha pública de Unstop permite leer las reglas, pero exige login para descargar BYPASS_CTF_2026_Rulebook.pdf. No se afirma inscripción del usuario."
    },
    {
      "id": "autoreply-ctf-2026",
      "name": "AutoReply CTF 2026",
      "start": "2026-12-28T09:00:00.000Z",
      "url": "https://autoreplypro.xyz/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "team_size": "individual",
      "prizes": "Dominios XYZ y vouchers de SkillBit Academy y CyberDefenders; sin cantidades ni importes publicados.",
      "description": "El sitio oficial ahora carga con JavaScript y permite leer portada, Rules y Register. Publica dominios XYZ y vouchers de SkillBit Academy y CyberDefenders. Confirma juego individual, una cuenta por persona y resolución independiente. Prohíbe toda asistencia de IA durante la competencia, incluidos chatbots, agentes, búsqueda, traducción y autocompletado con IA; también prohíbe fuerza bruta, escaneo masivo y ataques a la plataforma. El calendario explícito fija 28/12/2026 a las 12:00 GMT+3 hasta 29/12 a las 12:00 GMT+3, 24 horas: coincide con los ISO existentes y se conservan. Hay un texto descriptivo contradictorio que dice seis horas, insuficiente para reemplazar ese calendario. El formulario público pide usuario, correo y contraseña; no publica cierre ni costo y su ausencia no demuestra gratuidad. La temática North Atlantic no acredita una restricción geográfica."
    },
    {
      "id": "new-year-ctf-2027",
      "name": "New Year CTF 2027",
      "start": "2027-01-09T09:00:00.000Z",
      "url": "https://ctf-spcs.mf.grsu.by/games/6",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "team_size": "1–3 en el portal oficial; CTFtime todavía indica 1–5",
      "description": "El portal oficial ahora carga con JavaScript y muestra la ficha New Year CTF 2027. La ficha rotula tres jugadores y las reglas generales enlazadas permiten equipos de uno a tres, frente a uno a cinco en CTFtime y en el registro previo; se incorpora esa discrepancia y el máximo publicado por el portal oficial. No se confirma capacidad para cinco sin aclaración del organizador. Mantiene una cuenta personal por participante y prohíbe compartir flags o soluciones durante el evento. La ficha muestra 09/01/2027 09:00 a 10/01/2027 09:00 sin zona rotulada; CTFtime publica esos horarios en UTC, coincidentes con start y end existentes, que se conservan. Unirse al juego requiere login. No se publica cierre de registro, costo ni admisión geográfica explícita; no se infiere gratuidad ni acceso desde Argentina. La consulta al canal oficial de Telegram no cargó: Site Unavailable. Se omite registration_deadline sin corregir por suposición el año incoherente registrado previamente."
    },
    {
      "id": "hackday-2027-qualifications",
      "name": "HackDay 2027 - Qualifications",
      "start": "2027-01-29T19:00:00.000Z",
      "url": "https://hackday.fr/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "registration_deadline": "2027-01-29T12:00:00+01:00",
      "fee": "gratis",
      "eligibility": "Estudiantes de educación superior o secundaria de cualquier país, en equipos de 4–6; comprobante vigente de matrícula obligatorio. Estudiás en UNLaM, pero no se verificó el comprobante exigido · para vos: dudoso",
      "team_size": "4–6 estudiantes; se permiten distintas instituciones",
      "description": "La página oficial de inscripción 2027 recomienda registrarse antes del domingo 24/01/2027 a las 23:59 de París (19:59 ART) para revisar los comprobantes de matrícula a tiempo. Permite inscripción hasta el viernes 29/01/2027 a las 12:00 de París (08:00 ART): ese límite final se incorpora como registration_deadline. Los comprobantes recibidos después del 24/01 podrían no validarse antes de la clasificatoria. Exige equipos de cuatro a seis estudiantes y comprobante vigente; permite mezclar instituciones y advierte que sin esos requisitos no se acepta la solicitud. About confirma clasificación desde cualquier país y gratuidad. El formulario está abierto y pide correo estudiantil, escuela y datos académicos; no se envió. Se conserva el calendario de 48 horas del 29/01 a las 20:00 al 31/01 a las 20:00 de París, coincidente con start y end existentes. No se acredita validación documental ni inscripción del usuario."
    }
  ]
}
```

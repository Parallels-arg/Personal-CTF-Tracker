# CTF Deep Check — 2026-12-07

Usé un navegador real con JavaScript y pude leer fuentes oficiales de **6 de los 8 eventos**: los portales de VianuCTF, Picanthon, Rawstrix y Whoami-Labs, el formulario oficial 2027 de MITRE y el anuncio firmado de Leo en Codeforces. También leí el sitio institucional de Cryptonite. niteCTF quedó en blanco por un fallo de WebGL; DMOJ, la portada de MITRE y los portales de VOID permanecieron en «Performing security verification». Para MITRE y VOID se pudo leer además el contenido textual oficial. Se consultaron cuatro fichas individuales existentes de CTFtime. No se crearon cuentas ni se enviaron formularios.

La rotación dejó **10 eventos finalmente fuera de la cola**, tras excepciones y relleno. El próximo retorno es `idkthectf-2026`, el **2026-12-07 a las 12:06:10 ART**, por fin de pausa; `pothloe-ctf-2026` retorna al mismo tiempo. Se fijó la cola el **07/12/2026 a las 12:04:31 ART** y no se recalculó durante la investigación. El retorno informado era posterior a ese corte. Se usó la revisión procesada más reciente de cada evento, con novedades por encima de pausas antiguas; se comparó el fin de pausa con la entrada en la ventana de próximos siete días.

Había seis candidatos habilitados; se completó con los pausados revisados hace más tiempo, `the-final-exploit-ctf-2026-quals` y `whoami-labs-electro-station-ctf-2026` (última revisión: 01/12), ambos fuera de las últimas 24 horas. Orden final: `nitectf-2026`, `leos-20th-birthday-bash-2026`, `vianuctf-2026-qualifiers`, `picanthon-cyberseguridad-2026`, `mitre-ectf-2027`, `rawstrix-ctf-2027`, `the-final-exploit-ctf-2026-quals`, `whoami-labs-electro-station-ctf-2026`. Los primeros cuatro entraron por inicio en los próximos siete días. Solo se revisaron eventos existentes.

- **The Final Exploit: cambio importante.** Portada y reglas oficiales ahora fijan **máximo cuatro integrantes**, frente a cinco en el repositorio, y **70 equipos finalistas**: 30 International (23 Open y 7 Women), 18 universidades, 11 escuelas y 11 Jordan Women. La última división exige estudiantes mujeres en Jordania. International sigue admitiendo equipos de fuera de Jordania; tu residencia permite la división Open. La final presencial continúa sujeta a clasificación y verificación. Se conservan fechas. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro público](https://ctf.voidteamjo.com/register) · [Términos](https://ctf.voidteamjo.com/terms)
- **VianuCTF:** CyberEDU ya carga y confirma modalidad individual, Seniors desde 19 años y Juniors menores de 19. No confirma explícitamente la admisión desde Argentina; sigue «para vos: dudoso». El acceso a inscripción requiere autenticación, sin costo ni cierre en el texto público. La final presencial es el 23/01/2027 en Bucarest, para los 30 mejores de cada categoría, y prohíbe IA. [Oficial](https://vianuhack.club/) · [Plataforma leída con JavaScript](https://app.cyber-edu.co/competition/security-challenge-2026?tenant=cyberedu) · [Discord público](https://discord.gg/AkkWYX6mdf)
- **MITRE:** se recuperan URL y verificación oficiales frente a la ficha de CTFtime en la carga actual. El formulario específico confirma el desafío UAV y ceremonia virtual el 23/04. El cierre de equipos anunciado es 31/01/2027, sin hora ni zona; no se convierte a una marca ISO inventada. El reglamento y acuerdo enlazados siguen siendo de 2026. La gratuidad y el equipo sin límite se revalidaron en la hoja 2027 para asesores. [Portada y FAQ](https://ectf.mitre.org/) · [Asesores](https://ectf.mitre.org/team-advisors/) · [Hoja 2027](https://ectf.mitre.org/wp-content/uploads/2026/09/2027-eCTF-Advisor-Info-Sheet.pdf) · [Formulario oficial](https://forms.cloud.microsoft/pages/responsepage.aspx?id=SNwgxlAdUkmLOd9NVNdNgrF1CMYf_EVClmR-PFbsj-BUMEtHR1A4VUk5MkFROFFHN1VRMVg5MVQxRS4u&route=shorturl) · [Reglas aún de 2026](https://rules.ectf.mitre.org/) · [CTFtime](https://ctftime.org/event/3527/)
- **Rawstrix:** se recuperan URL y verificación oficiales. Sin cambios en gratuidad, acceso mundial, equipos de uno a cuatro o cierre **24/01/2027 a las 15:29 ART**. La portada confirma también Premium de Code Review Lab para equipos destacados y 30% de descuento anual para participantes registrados después del evento. La página del socio requiere un código para consultar la oferta particular; no se prueba ningún código. [Portada, inscripción y reglas](https://rawstrix.com/ctf/) · [Socio](https://www.codereviewlab.com/rawstrix) · [CTFtime](https://ctftime.org/event/3530/)

Los overrides se usaron únicamente para selección y orden. El JSON conserva exactamente los inicios y finales de data/events.json: no hubo una nueva corrección oficial de calendario. No se infiere una inscripción del usuario ni una fecha de nacimiento. La edad adulta confirmada alcanza los mínimos de edad revisados, pero no resuelve requisitos de asesor, admisión internacional o clasificación.

## Revisados sin cambios

- `nitectf-2026` — Portada en blanco; la consola confirma «Error creating WebGL context.». Sitemap HTTP 404 y lectura textual limitada a «You need to enable JavaScript to run this app.». Cryptonite solo publica información institucional y Discord muestra la invitación niteCTF '26, con cuenta requerida para leer anuncios. Las redes previamente inaccesibles no se reintentaron. CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente. Publica premios nuevos, pero no se trasladan al JSON sin corroboración oficial accesible. El aviso antiguo «Registrations opening soon!» no pudo revalidarse hoy. Siguen sin confirmarse cierre, costo, equipo y elegibilidad. [Portal](https://nitectf.cryptonitemit.in/) · [Organizador](https://cryptonitemit.in/) · [Discord](https://discord.gg/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en verificación; el anuncio del propio organizador en Codeforces sí pudo leerse y mantiene fechas, equipos de uno a diez y prohibición de IA generativa interactiva. CTFtime conserva carácter casual sin puntos, cuenta DMOJ compartida por equipo y bounty del problema T. No se publica cierre ni costo; que DMOJ aloje gratis el concurso no acredita gratuidad de inscripción. [Concurso](https://dmoj.ca/contest/leo20) · [Anuncio firmado](https://codeforces.com/blog/entry/158417) · [CTFtime](https://ctftime.org/event/3498/)
- `picanthon-cyberseguridad-2026` — Portada, FAQ e inscripción cargaron. El FAQ dice «la inscripción está abierta.». Se mantienen exactamente tres integrantes evaluados como equipo y disponibilidad presencial de los tres el 12/12 de 09:00 a 21:00 ART en Fardo House, Buenos Aires. Universidad y empresa son opcionales en el formulario; no se inventa restricción académica. Sin costo o cierre publicados, y sin evidencia para confirmar admisión del equipo. El fin ya está correctamente cargado. [Portada y FAQ](https://picanthon-cyber.vercel.app/) · [Inscripción](https://picanthon-cyber.vercel.app/inscripcion) · [Formulario de equipo](https://picanthon-cyber.vercel.app/inscripcion/equipo)
- `whoami-labs-electro-station-ctf-2026` — Briefing, reglamento completo, registro general y condiciones de uso cargaron. Se mantienen 16/01 a las 10:00 ART hasta 18/01 a las 01:59 ART, 40 retos, 150 plazas, solo o equipos de uno a tres, puntos fijos, Docker local y prohibición de usar IA como solucionador. Las condiciones y el registro confirman mayoría de 18 años y cuenta gratuita; no se atribuye automáticamente ese costo a la temporada. La inscripción específica y gestión de escuadrones requieren sesión. Sin cierre de registro ni costo particular publicados; no se confunde el cierre del arena con el de inscripción. [Temporada](https://whoami-labs.com/ctf/temporada/2026-2) · [Registro general](https://whoami-labs.com/register) · [Condiciones](https://whoami-labs.com/condiciones-uso)
- `mitre-ectf-2027` — **Sin novedad en el registro individual**, aunque figura en el JSON por recuperación de fuente y aclaraciones: el formulario conserva literalmente «an individual competitor registration form will be released in December.». No se inventa día de apertura ni cierre individual y no se da por disponible ese formulario. La inscripción de equipos es para asesores. No se encontró la versión 2027 de las reglas técnicas ni del acuerdo internacional en los enlaces consultados.

```json
{
  "events": [
    {
      "id": "vianuctf-2026-qualifiers",
      "name": "SecurITy Challenge - VianuCTF 2026 Qualifiers",
      "start": "2026-12-12T10:00:00.000Z",
      "url": "https://vianuhack.club/",
      "verified_by": [
        "oficial",
        "ctftime"
      ],
      "end": "2026-12-13T10:00:00.000Z",
      "team_size": "individual",
      "eligibility": "Competencia estudiantil; Juniors menores de 19 y Seniors desde 19; admisión de estudiantes universitarios desde Argentina sin confirmar explícitamente · para vos: dudoso",
      "description": "CyberEDU ya pudo leerse con JavaScript: confirma modalidad individual, Seniors desde 19 años, Juniors menores de 19 y clasificatorio del 12 al 13/12/2026 de 12:00 a 12:00 de Rumania (UTC+2), coincidente con las fechas existentes. Los 30 mejores de cada categoría pasan a la final presencial en Bucarest el 23/01/2027, donde se prohíbe usar IA. La inscripción requiere autenticación; el texto público no aclara admisión internacional ni publica costo o cierre. Discord solo permite leer la invitación sin una cuenta. Se conserva la elegibilidad como dudosa."
    },
    {
      "id": "mitre-ectf-2027",
      "name": "2027 Embedded Capture the Flag",
      "start": "2027-01-20T17:00:00.000Z",
      "url": "https://ectf.mitre.org/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "end": "2027-04-14T16:00:00.000Z",
      "fee": "gratis; hardware adicional opcional",
      "team_size": "sin límite; requiere asesor académico",
      "eligibility": "Estudiantes activos; ciudadanos o residentes permanentes de EE.UU. desde 13 años y la mayoría de extranjeros desde 18; programación básica y asesor académico requeridos; asesor y acuerdo de 2027 sin confirmar · para vos: dudoso",
      "ctftime_rated": false,
      "description": "Se restituyen URL y verificación oficiales. La portada y el formulario de 2027 confirman bootloader seguro para UAV, inicio el 20/01 y cierre el 14/04; se preservan los horarios ISO existentes, coincidentes con CTFtime. La ceremonia del 23/04 es virtual. La inscripción de equipos la presenta un docente o persona afiliada a la institución; el formulario individual sigue anunciado para diciembre. La portada indica 31/01/2027 como último día de inscripción de equipos y 13/01 para garantizar incorporación al inicio, sin hora ni zona: no se inventa registration_deadline. La documentación de reglas y el acuerdo enlazado siguen siendo de 2026, por lo que no se atribuyen sus excepciones internacionales a 2027."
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
      "end": "2027-01-27T04:30:00.000Z",
      "registration_deadline": "2027-01-24T18:29:00.000Z",
      "fee": "gratis",
      "eligibility": "Abierto a participantes de cualquier país, estudiantes y profesionales",
      "team_size": "1 a 4 integrantes",
      "ctftime_rated": null,
      "prizes": "Voucher CRTP para el equipo ganador; Premium de Code Review Lab para equipos destacados y 30% de descuento anual para cada participante registrado tras el evento.",
      "description": "Se restituyen URL y verificación oficiales. Portada, registro y reglas confirman evento online de 24 horas desde el 26/01/2027 a las 10:00 IST (04:30 UTC) y cierre de inscripción el 24/01 a las 23:59 IST (18:29 UTC; 15:29 ART). Cada participante debe registrarse; el capitán crea el equipo, agrega hasta tres integrantes o comparte invitación, y las credenciales se envían por correo antes del evento. Una sola plantilla por persona, sin compartir flags, pistas o soluciones con otros equipos; ataques limitados a retos y sin fuerza bruta o escaneo masivo salvo autorización del reto. Se confirma el socio Code Review Lab y su oferta; no se copian duraciones de premios no detalladas en la portada. CTFtime mantiene peso futuro pendiente. Se conservan las fechas existentes."
    },
    {
      "id": "the-final-exploit-ctf-2026-quals",
      "name": "THE FINAL EXPLOIT CTF 2026 — Qualifiers",
      "start": "2026-12-29T12:00:00.000Z",
      "url": "https://voidteamjo.com/",
      "verified_by": [
        "ctftime",
        "oficial"
      ],
      "end": "2026-12-31T12:00:00.000Z",
      "team_size": "hasta 4 integrantes; una sola plantilla por persona",
      "eligibility": "International: equipos fuera de Jordania; Women solo mujeres. Universidades y escuelas: estudiantes en Jordania; Women Jordania: solo estudiantes mujeres de escuelas o universidades del país. Final sujeta a clasificación y verificación · para vos: sí",
      "description": "Cambio de reglas confirmado por la portada oficial y el reglamento textual: el máximo baja de cinco a cuatro integrantes y la final presencial en Amán pasa a 70 equipos. Distribución: 30 International (23 Open y 7 Women), 18 universidades de Jordania, 11 escuelas de Jordania y 11 Jordan Women. Esta última división exige ser estudiante de escuela o universidad en Jordania. International admite equipos fuera de Jordania. Los finalistas pueden tener que presentar writeups, entrevistas y verificación de identidad o matrícula dentro de las 48 horas posteriores al clasificatorio. Se mantienen prohibición de agentes autónomos y uso de chatbots solo para conceptos, sintaxis e ideas con ejecución humana. La portada conserva inicio el 29/12/2026 a las 12:00 UTC y duración de 48 horas; no se cambian fechas. El navegador permaneció en verificación; la lectura textual oficial permitió verificar estas novedades. Sin costo ni cierre exacto de inscripción publicados."
    }
  ]
}
```

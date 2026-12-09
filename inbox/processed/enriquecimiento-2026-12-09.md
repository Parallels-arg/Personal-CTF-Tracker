# CTF Deep Check — 2026-12-09

Usé un navegador real con JavaScript y pude leer **5 de los 8 portales oficiales seleccionados**: APEX, VianuCTF, Picanthon, BlackPanda y The Final Exploit. Además leí el anuncio firmado de Leo, el formulario oficial 2027 de MITRE, Unstop, el sitio y formulario Tally del organizador de BlackPanda, Cryptonite y las invitaciones públicas accesibles. niteCTF quedó en blanco por WebGL; DMOJ y la portada MITRE permanecieron en verificación de seguridad. Se usaron versiones textuales oficiales y CTFtime como respaldo. No se completaron registros, no se enviaron datos ni se ingresó a cuentas. Los enlaces WhatsApp de CTF7 intentaron abrir el protocolo de la aplicación; el navegador rechazó ese destino y no se intentó eludir la restricción.

La rotación dejó **12 eventos finalmente fuera de la cola**, después de excepciones y relleno. El próximo en volver es `bsides-algiers-2026-ctf`, el **2026-12-10 a las 12:07:44 ART**, por fin de pausa; `uoftctf-2027`, `la-ctf-2027` y `undutmaning-2027` retornan al mismo tiempo. Había 12 candidatos habilitados y se revisaron los primeros ocho por prioridad y comienzo efectivo: otros cuatro quedaron fuera por el límite de la pasada, no por rotación. No fue necesario rellenar con pausados. Se fijó la cola el **09/12/2026 a las 11:59:47 ART**, usando la revisión procesada más reciente, sus novedades y la excepción de próximos siete días. Se comparó el fin de pausa con la entrada de inicio o cierre en esa ventana.

Orden final: `nitectf-2026`, `apex-ctf-2026`, `leos-20th-birthday-bash-2026`, `vianuctf-2026-qualifiers`, `picanthon-cyberseguridad-2026`, `blackpanda-labs-ctf-2026`, `the-final-exploit-ctf-2026-quals`, `mitre-ectf-2027`. niteCTF, Leo, VianuCTF y Picanthon entraron por comienzo en los próximos siete días. APEX ya estaba en curso, sin haber terminado al corte, y no tenía revisión previa; no se trató su inicio pasado como excepción futura. APEX y BlackPanda ya estaban en data/events.json: no se buscaron eventos nuevos.

- **APEX: inscripción cerrada y perfil excluido.** Unstop, publicado por SVPCET, precisa el **09/12/2026 a las 17:00 IST = 11:30 UTC = 08:30 ART**, y muestra «Registration Closed». El detalle expandido establece estudiantes de instituciones de India. Se reemplaza «dudoso» por **«para vos: no»** para el perfil UNLaM en Argentina. Conserva 2–4 integrantes, clasificatorio gratuito, registro obligatorio en Unstop y final presencial para clasificados en SVPCET, Nagpur, el 19–20/12. La cuenta regresiva del portal discrepa con la hora explícita de la ficha y Unstop; se preservan las fechas ISO, respaldadas por esas horas rotuladas. [Ficha anfitriona](https://ctf7.com/events/apex-ctf/) · [Portal](https://apex.ctf7.com/) · [Convocatoria y cierre oficial](https://unstop.com/hackathons/apex-ctf-st-vincent-pallotti-college-of-engineering-and-technology-svpcet-nagpur-1820854)
- **BlackPanda: admisión condicionada, registro provisional y premios precisos.** La convocatoria del organizador enlaza un Tally de interés temprano: exige las dos acciones de comunidad y confirmación final tras revisión. No hay evidencia de su cumplimiento ni admisión del usuario; se corrige a **«para vos: dudoso»**. El Tally publica un enlace WhatsApp diferente del de CTF7. El organizador confirma un voucher TC-VAPT para el primer puesto, reparto aún pendiente, y **12 meses totales de HackerDNA Pro**, divididos entre integrantes del equipo ganador. CCSA/eBook para hasta 30 participantes sigue condicionado y no es premio garantizado. La ficha CTF7 conserva 20/12 de 05:30 a 11:30 ART y cierre el 15/12 sin hora; Tally llama tentativa a la fecha y el organizador anuncia horarios y plataforma por confirmar. No se inventa cierre ni se modifican fechas. [Organizador](https://blackpandalabs.in/events/blackpanda-labs-ctf-2026) · [Tally oficial](https://tally.so/r/PRzGJx) · [Ficha CTF7](https://ctf7.com/events/blackpanda-labs-ctf-2026/)

Se incluyen solo esos dos eventos en el JSON. Los overrides se usaron exclusivamente para selección y orden; no se copiaron al resultado. Se conservan inicio y fin de data/events.json. Esta revisión no acredita inscripción del usuario en ningún evento.

## Revisados sin cambios

- `nitectf-2026` — Página en blanco y consola con «Error creating WebGL context.». Sitemap HTTP 404 y versión textual limitada a «You need to enable JavaScript to run this app.». El sitio institucional de Cryptonite no aporta condiciones de la edición. Discord muestra la invitación niteCTF '26 y exige cuenta para leer canales; redes previamente bloqueadas no se reintentaron. CTFtime conserva 11–13/12 de 09:00 a 09:00 ART y peso futuro pendiente. Sin cierre, costo, equipo o elegibilidad precisa confirmados oficialmente. El aviso histórico «Registrations opening soon!» no pudo revalidarse hoy; no se inventa fecha. [Portal](https://nitectf.cryptonitemit.in/) · [Cryptonite](https://cryptonitemit.in/) · [Discord](https://discord.gg/jw8bdf3Hw4) · [CTFtime](https://ctftime.org/event/3367/)
- `leos-20th-birthday-bash-2026` — DMOJ permaneció en «Performing security verification» y su lectura textual no estuvo accesible. El anuncio firmado de SanguineChameleon conserva 11/12 a las 22:00 ART hasta 12/12 a las 22:00 ART, equipos de uno a diez y prohibición de IA generativa interactiva. No confirma costo ni cierre de registro; no se deducen de la duración o de la invitación pública. [Concurso](https://dmoj.ca/contest/leo20) · [Anuncio del organizador](https://codeforces.com/blog/entry/158417)
- `vianuctf-2026-qualifiers` — Portada, reglas y CyberEDU cargaron con JavaScript. Se mantienen el 12–13/12 de 07:00 a 07:00 ART, competencia individual, Juniors menores de 19 y Seniors desde 19, 30 clasificados por categoría y final en Bucarest el 23/01/2027. Sin cambios en reglas contra colaboración, flag hoarding, ataques a infraestructura o IA en la final. CyberEDU requiere autenticación para inscribirse; el contenido público no resuelve costo, cierre o admisión internacional de estudiantes universitarios desde Argentina. Se conserva la evaluación dudosa. [Portada](https://vianuhack.club/) · [Reglas](https://vianuhack.club/rules/) · [CyberEDU](https://app.cyber-edu.co/competition/security-challenge-2026)
- `picanthon-cyberseguridad-2026` — Portada, FAQ y formulario de equipo mantienen 12/12 de 09:00 a 21:00 ART en Fardo House, Buenos Aires, tres integrantes evaluados juntos y disponibilidad presencial completa. Universidad y empresa siguen opcionales. El FAQ conserva «la inscripción está abierta.». No se publica costo o cierre ni se confirma admisión del equipo. [Portada y FAQ](https://picanthon-cyber.vercel.app/) · [Formulario](https://picanthon-cyber.vercel.app/inscripcion/equipo)
- `the-final-exploit-ctf-2026-quals` — Portada, reglas y registro ya son legibles en navegador. Se mantienen inicio 29/12 a las 09:00 ART, 48 horas, máximo cuatro integrantes y 70 equipos finalistas; divisiones y verificación posterior coinciden con la revisión del 07/12. Registro incluye Argentina, coherente con International para equipos fuera de Jordania. No hay cierre exacto ni costo publicados. Las restricciones de IA y colaboración siguen iguales; la mejora de acceso no se interpreta como cambio de condiciones. [Portada](https://voidteamjo.com/) · [Reglas](https://ctf.voidteamjo.com/rules) · [Registro](https://ctf.voidteamjo.com/register)
- `mitre-ectf-2027` — Portada en verificación, pero texto oficial y formulario 2027 legibles. Se mantienen enero 20–abril 14 y ceremonia virtual abril 23; último día de registro de equipos enero 31 y garantía de incorporación para enero 13, sin hora o zona publicadas. El formulario para asesores conserva literalmente «an individual competitor registration form will be released in December.». No se da por disponible el formulario individual ni se inventa fecha. Reglas enlazadas siguen identificándose como 2026. Sin novedades que resuelvan asesor o admisión personal aplicable a 2027. [Portada y FAQ](https://ectf.mitre.org/) · [Formulario](https://forms.cloud.microsoft/g/P0AxZuzTnS) · [Reglas aún 2026](https://rules.ectf.mitre.org/)

```json
{
  "events": [
    {
      "id": "apex-ctf-2026",
      "name": "APEX CTF 2026 — Qualifier",
      "start": "2026-12-09T12:30:00.000Z",
      "url": "https://apex.ctf7.com/",
      "verified_by": [
        "oficial"
      ],
      "end": "2026-12-09T20:30:00.000Z",
      "registration_deadline": "2026-12-09T11:30:00Z",
      "fee": "gratis en clasificatorio; condiciones de la final por anunciar",
      "team_size": "2–4 integrantes",
      "eligibility": "Estudiantes de instituciones de educación superior de India; final presencial en SVPCET, Nagpur, sujeta a clasificación · para vos: no",
      "description": "La convocatoria publicada por SVPCET en Unstop precisa cierre el 09/12/2026 a las 17:00 IST (11:30 UTC; 08:30 ART) y muestra Registration Closed. Confirma elegibilidad de estudiantes de instituciones de India, por lo que el perfil UNLaM en Argentina no cumple la restricción. Exige registro por Unstop además de CTF7; no se da por inscripto al usuario. Se preserva el clasificatorio del 09/12 de 12:30 a 20:30 UTC, confirmado por el texto horario de Unstop y la ficha de CTF7. La cuenta regresiva del portal no coincide con esa hora rotulada, pero no se usa para alterar las fechas. La final presencial está anunciada para el 19–20/12 en SVPCET, Nagpur, solo para clasificados. Reglas: cuentas del equipo registrado, sin compartir flags ni colaborar entre equipos, sin ataques a infraestructura y posibles writeups de verificación. Las condiciones adicionales de la final serán comunicadas a los clasificados."
    },
    {
      "id": "blackpanda-labs-ctf-2026",
      "name": "BlackPanda Labs CTF 2026",
      "start": "2026-12-20T08:30:00.000Z",
      "url": "https://blackpandalabs.in/events/blackpanda-labs-ctf-2026",
      "verified_by": [
        "oficial"
      ],
      "end": "2026-12-20T14:30:00.000Z",
      "fee": "gratis",
      "team_size": "individual o equipos de hasta 4 según CTF7",
      "eligibility": "Abierto mundialmente; exige seguir Instagram oficial y unirse al WhatsApp, revisión de requisitos y confirmación final del organizador; cumplimiento y admisión sin confirmar · para vos: dudoso",
      "prizes": "Primer puesto: un voucher TC-VAPT (reparto por definir) y 12 meses totales de HackerDNA Pro divididos entre integrantes; CCSA todavía no confirmado.",
      "description": "Se usa la convocatoria del propio organizador, que enlaza el registro de interés en https://tally.so/r/PRzGJx sin requerir una cuenta del sitio. El formulario aclara que la participación requiere seguir el Instagram oficial, unirse al grupo WhatsApp y recibir confirmación final tras revisar datos y requisitos de comunidad; se corrige la evaluación personal de sí a dudoso. El formulario enlaza un grupo WhatsApp diferente del listado en CTF7. La fecha 20/12 es tentativa en Tally y el organizador todavía anuncia plataforma, reglas y horarios por confirmar; CTF7 publica 08:30–14:30 UTC y cierre el 15/12 sin hora. Se preservan las fechas existentes, sin deducir un cierre ISO. Se confirman para el primer puesto un voucher TC-VAPT y 12 meses totales de HackerDNA Pro divididos entre integrantes; acceso CCSA y eBook para hasta 30 participantes siguen sujetos a confirmación y no se presentan como premios garantizados."
    }
  ]
}
```

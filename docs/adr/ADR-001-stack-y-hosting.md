# ADR-001. Stack y hosting de gerzain.ca

| Campo | Valor |
|---|---|
| Estado | **Aceptado** (v1.0, 2026-09-28, con las cuatro respuestas de Gerz al final; D33). Historial: v0.1 del 2026-09-09; v0.2 del 2026-09-10 añadió rutas por idioma, datos estructurados y repo público (auditoría interna, cambio 7) |
| Contexto | Fase 2 del plan maestro (§6). Dominio registrado; DNS ya en Cloudflare (zona activa desde el 10-sep) |
| Decide | Gerz |
| Relacionado | Documentos internos: plan maestro §4 (arquitectura de la página) y diseño del agente descartado; conexiones #11 (presupuesto de nube) y #21 (gateway de modelos) |

> **Sobre las referencias:** este ADR es la copia pública de un registro interno. Los identificadores `D` y `#`, el "plan maestro", ADR-002, MEMORY y AGENTS apuntan a documentos de un repositorio privado que no se publica; se conservan para que el texto coincida con el original, y ninguna decisión depende de leerlos.

> **Nota del 2026-10-01 (D43):** el agente Gerzaín IA se descartó antes de construirse. Las menciones a su panel, a su endpoint y a la Fase 5 en este ADR quedan como registro de la decisión original; `services/` solo aloja el beacon.

## Contexto

El sitio es una página larga en tres idiomas (inglés por defecto, español y francés, cada uno compuesto desde cero, D11 y D15), con dos demos interactivas de datos sintéticos, analíticos sin identificadores y, en Fase 5, un panel de agente que llama a un endpoint del servidor. Restricciones que ya están decididas y no se re-litigan:

1. Sin cookies de terceros, sin analíticos de terceros, tipografía autohospedada, DNT y GPC respetados (mapa del sitio, reglas transversales).
2. Nunca navegador → modelo directo: Gerzaín IA pasa por un gateway server-side con llave virtual y presupuesto (conexión #21). *El agente se descartó el 2026-10-01 (D43); la regla sigue valiendo para cualquier llamada futura a un modelo.*
3. Presupuesto y alertas de nube desde el día uno (conexión #11).
4. Preferencias globales de Gerz: Next.js App Router, TypeScript estricto, Tailwind + shadcn/ui, pnpm, GCP como nube principal.
5. Costo objetivo: centavos al mes en reposo. Es un sitio personal sin cliente; cualquier costo fijo se paga de bolsillo.
6. **Una URL por idioma** (`/en/`, `/es/`, `/fr/`), con `hreflang` recíproco y autorreferente y sin redirección por IP: es la guía de Google para sitios multilingües, y un conmutador que cambie el texto en la misma URL la incumple. El idioma preferido se recuerda solo en el navegador. La raíz `/` sirve el inglés.
7. **Entidad consistente para buscadores y asistentes de IA**: JSON-LD `Person` en cada página con nombre, `jobTitle` idéntico al de LinkedIn y `sameAs` a LinkedIn y GitHub. Un archivo llms.txt es opcional y de costo cero: la evidencia de 2026 muestra que casi ningún bot lo lee (plan maestro §3.7).
8. **El código del sitio es público** ("el sitio es su propio caso de estudio", plan maestro §3 punto 6 y §4.1 pie): sus ADR, su política de privacidad y sus analíticos se leen como un proyecto más. Consecuencia: el sitio vive en un repo separado del repo interno `gerzain-ca`, que guarda análisis, respaldo y nombrabilidad y nunca se hace público.

El sitio tiene dos naturalezas distintas y conviene separarlas en la decisión: **la página** (contenido estático, demos que corren en el navegador) y **los servicios** (contador de analíticos y endpoint del agente), que necesitan servidor.

## Opciones consideradas

### A. Todo estático en Cloudflare, servicios en Cloudflare Workers

Next.js App Router con `output: 'export'` desplegado en Cloudflare Pages. Analíticos y endpoint del agente como Workers con KV o D1 para los contadores diarios. El gateway de modelos (#21) queda fuera de Cloudflare, en Cloud Run, y el Worker lo llama.

- A favor: costo cero en el plan gratuito, CDN global, dominio ya en Cloudflare, sin instancias que dormir, despliegue en segundos desde git.
- En contra: separa el sitio de la nube donde vive el resto del portafolio (Firestore, BigQuery, gateway); dos proveedores para un sitio pequeño; los Workers no corren el runtime de Node completo, así que el SDK del gateway o cualquier librería pesada puede no funcionar; las funciones de servidor de Next.js (route handlers, server actions) no existen en un export estático, hay que escribirlas aparte como Workers.

### B. Next.js completo en Cloud Run, Cloudflare como DNS y proxy

Next.js App Router con SSR y route handlers, imagen en Cloud Run con mínimo de instancias en cero, Firestore para los contadores diarios de analíticos (mismo patrón de un documento por día ya probado en la plataforma de aprendizaje anónima), Cloudflare delante como proxy y caché. El endpoint del agente es un route handler que llama al gateway (#21).

- A favor: es exactamente el patrón ya operado en dos proyectos del portafolio en producción, con runbook, CI y lecciones aprendidas; una sola nube para sitio, analíticos, gateway y presupuesto; Next.js sin recortes, así que las demos y el panel del agente pueden ser componentes de servidor o cliente según convenga.
- En contra: arranque en frío de uno a tres segundos cuando la instancia está dormida, que es la mayor parte del tiempo en un sitio personal; costo pequeño pero no cero (registro de contenedores, egress mínimo, Cloud Run por solicitud); la caché de Cloudflare mitiga el frío para la página pero no para el endpoint del agente.

### C. Híbrido: página estática en Cloudflare Pages, servicios en Cloud Run

Next.js con `output: 'export'` en Cloudflare Pages para la página y las demos. Un servicio pequeño en Cloud Run (puede ser un segundo proyecto Next.js solo con route handlers, o FastAPI) que expone dos rutas: el beacon de analíticos y el endpoint del agente. Firestore para los contadores. Cloudflare enruta `gerzain.ca/api/*` al servicio de Cloud Run y sirve todo lo demás desde Pages.

- A favor: la página nunca sufre arranque en frío y cuesta cero; los servicios viven en la nube del portafolio, junto al gateway y bajo el mismo presupuesto con alertas; el arranque en frío solo afecta al agente, que ya tiene una espera natural de respuesta del modelo; reutiliza el patrón de analíticos de la plataforma de aprendizaje anónima sin adaptarlo a KV.
- En contra: dos despliegues en lugar de uno; el export estático de Next.js renuncia a `next/image` con optimización y a las server actions, que este sitio no necesita; hay que cuidar el enrutamiento en Cloudflare para que `/api/*` vaya a Cloud Run sin caché.

### D. Astro estático en Cloudflare Pages

Descartada sin desarrollar: sería el sitio más ligero, pero se aparta del stack global sin que el ADR tenga un argumento fuerte a favor, y el panel del agente y las demos se escribirían en un framework que el resto del portafolio no usa.

## Recomendación

**Opción C, el híbrido.** Razones, en orden:

1. La página es el producto: debe cargar en frío en menos de un segundo desde cualquier lugar de Canadá y costar cero. Cloudflare Pages lo da sin negociar.
2. Los servicios son pocos, pequeños y ya tienen patrón probado en GCP. Ponerlos en Cloud Run junto al gateway (#21) los deja bajo un solo presupuesto con alertas al 50, 75, 90 y 100 % (#11), con Firestore para el documento diario de contadores.
3. La opción B es la más cómoda de operar pero castiga cada primera visita con el arranque en frío, y ese primer segundo es justo el momento en que un reclutador decide si sigue leyendo. La opción A elimina el frío pero mueve los servicios a un runtime distinto del resto del portafolio y complica el camino al gateway.
4. El costo estimado en reposo: cero por la página; centavos por Cloud Run con instancias mínimas en cero y por Firestore con unos cientos de escrituras diarias. Se confirma con el primer mes de facturación y se anota en MEMORY.

## Consecuencias

- **Repo público propio para el sitio: `gerzain.ca` bajo la cuenta personal de GitHub de Gerz** (la cuenta `LeafWiseLabs` es el usuario personal de Gerz, no una organización; el repo ya vive ahí), con `site/` (Next.js, export estático, desplegado por Cloudflare Pages desde git) y `services/` (Cloud Run: beacon de analíticos y endpoint del agente), en un `pnpm` workspace si conviene compartir tipos. Sus propios ADR en `docs/adr/`, empezando por una copia de este. Al repo público solo cruza `content/` con VoBo y barrido de PII; ningún archivo de `gerzain-ca` se mueve allí. Secretos solo en variables de entorno y Secret Manager; escaneo por prefijo de proveedor antes de cada push (lección del portafolio).
- Rutas por idioma: `out/en/`, `out/es/`, `out/fr/` generadas por el export estático con `generateStaticParams`, `<link rel="alternate" hreflang>` en las tres más `x-default` al inglés, `sitemap.xml` con las tres, y la raíz redirigida a `/en/` por regla de Cloudflare (301, sin geolocalización).
- Datos estructurados: JSON-LD `Person` (`name`, `jobTitle`, `address` solo ciudad, `sameAs`) y `Article` por caso; sin `email` ni teléfono en el marcado.
- Cloudflare: zona `gerzain.ca` con DNS, Pages para la página, una regla de enrutamiento para `/api/*` hacia Cloud Run, Web Analytics de Cloudflare **apagado** desde el principio (lección de un proyecto anterior: el CDN inyecta el beacon aunque el código no lo declare) y Email Address Obfuscation apagada.
- GCP: **un proyecto personal de GCP ya existente** (no compartido con otras empresas; aloja otros servicios personales de Gerz; presupuesto mensual de CAD 10 con alertas al 50, 75, 90 y 100 %), **región `us-central1`**, la misma donde ya corren sus otros servicios. Inventario del 28-sep: Cloud Run, Cloud Build, Artifact Registry, Secret Manager, BigQuery e IAP habilitados; **Firestore no está habilitado** y hay que activarlo para los contadores. Reglas de convivencia: nada se borra ni se toca de lo que ya existe en el proyecto; todo recurso del sitio lleva la etiqueta `app=gerzain-ca` y prefijo `gerzain-ca-` en el nombre; presupuesto propio filtrado por esa etiqueta, creado antes del primer despliegue, además del presupuesto del proyecto; cuenta de servicio mínima y propia para el CI; `--project` y `--account` explícitos en todo comando (lección 12 del portafolio). **En la copia pública de este ADR el identificador del proyecto se sustituye por "un proyecto personal de GCP"** (regla 3 de AGENTS: nombres de proyectos de nube fuera del sitio y de lo público).
- Analíticos: vocabulario cerrado de eventos (`pageview`, `cta_click`, `demo_open`, `agent_open`), `sendBeacon`, sin identificadores, un documento por día, rate limit global por instancia, DNT y GPC respetados. Sin "visitantes únicos" en ningún reporte.
- *Descartado el 2026-10-01 (D43); se conserva como registro.* Gerzaín IA (ADR-002) hereda esta decisión: el panel es un componente cliente de la página estática y habla con `/api/agent`, que a su vez habla con el gateway. Nunca hay llave de modelo en el navegador ni en el servicio del sitio; solo la llave virtual del gateway con presupuesto propio.
- Lighthouse en verde, WCAG AA y theme-aware se verifican en CI antes de cada despliegue a producción.

## Lo que este ADR deja abierto

1. Si el gateway (#21) no existe todavía cuando llegue la Fase 5, el endpoint del agente llama al modelo directamente desde Cloud Run con su propia llave en Secret Manager y su propio tope de gasto, y se migra al gateway cuando exista. Se registra en ADR-002.
2. Si Gerz prefiere un solo despliegue y acepta el arranque en frío, la opción B es válida y el resto del ADR no cambia salvo `site/` y `services/`, que se fusionan.

## Decisiones de Gerz (2026-09-28)

a. **Dos piezas: Cloudflare Pages para la página y Cloud Run para los servicios.** Aceptada la opción C tal como se recomendó.
b. **Un proyecto personal de GCP ya existente**, en lugar del proyecto nuevo recomendado. Razón de Gerz: es su proyecto personal para todo lo suyo, no comparte con otras empresas ni con proyectos que no sean personales. Condición expresa: no borrar nada de lo que ya corre ahí. Consecuencia: el presupuesto del proyecto se comparte con esos servicios, así que el sitio lleva un presupuesto propio filtrado por etiqueta (ver Consecuencias).
c. **Región `us-central1`**, en lugar de Montreal. Razón de Gerz: el proyecto ya corre ahí. Nota técnica registrada para que conste: el proyecto no fija la región (Cloud Run admite servicios en varias regiones dentro del mismo proyecto), pero mantener una sola región con el resto simplifica la operación y la señal "datos en Canadá" no aplica porque el sitio no guarda datos de personas. Si más adelante Gerz quiere Montreal, el cambio es redesplegar el servicio; no afecta a la página.
d. **Repo público `gerzain.ca` en la cuenta personal de GitHub de Gerz.** Confirmado el 2026-09-28: `LeafWiseLabs` es su usuario personal; el repo quedó ahí sin transferencia.

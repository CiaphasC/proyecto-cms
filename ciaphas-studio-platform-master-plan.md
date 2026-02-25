# Ciaphas Studio Platform - Master Plan

Fecha de referencia: **24 de febrero de 2026**  
Documento: Definicion completa del sistema en Markdown  
Estado: Version final consolidada (base `prototype.txt` + `prototype2.txt` + investigacion oficial)

---

## 1. Lo que quieres exactamente

Quieres construir una plataforma profesional para operar servicios de consulta pagada en linea, con estas condiciones:

1. Sitios publicos en **Next.js**.
2. Edicion de contenido desde un **CMS central** sin tocar codigo.
3. **Backend y n8n en Hostinger VPS**.
4. **TiDB Cloud** para datos de negocio y contenido.
5. **Cloudflare R2** para media, escalando a plan pago cuando se requiera mas almacenamiento.
6. Integracion de pagos real (Culqi o Mercado Pago).
7. Medicion de conversiones (formulario y pago) con GTM + GA4 + Meta.
8. Seguridad, auditoria, trazabilidad y capacidad de escalar a multiples sitios/clientes.

---

## 2. Nombre del producto

## 2.1 Nombre principal
**Ciaphas Studio Platform**

## 2.2 Nombre comercial del vertical actual
**Ciaphas Studio Platform - Consultas Agua y Desague Lima**

## 2.3 Nombres tecnicos sugeridos

| Componente | Nombre |
|---|---|
| CMS | `ciaphas-studio` |
| Front publico por cliente | `ciaphas-public-site-<cliente>` |
| Backend API | `ciaphas-content-api` |
| Automatizaciones | `ciaphas-automations` |
| Contrato compartido | `ciaphas-content-contract` |
| Media | `ciaphas-media` |

---

## 3. Arquitectura final

## 3.1 Diagrama de contexto

```mermaid
flowchart TD
    U[Usuario final] --> F[Front Next.js - Vercel]
    E[Editor/Operador] --> C[CMS Next.js - Vercel]
    F --> A[API NestJS - Hostinger VPS]
    C --> A
    A --> D[TiDB Cloud]
    A --> R[Cloudflare R2]
    A --> P[Pasarela pago]
    P -->|Webhook firmado| A
    A --> O[Outbox Events]
    O --> N[n8n - Hostinger VPS]
    F --> T[GTM]
    T --> G[GA4]
    T --> M[Meta Pixel]
```

## 3.2 Diagrama de despliegue

```mermaid
flowchart LR
    subgraph Vercel
      VP[Public Site Next.js]
      VC[CMS Next.js]
    end

    subgraph Hostinger_VPS
      RP[Reverse Proxy TLS]
      API[API NestJS]
      N8[n8n Main]
      NW[n8n Worker]
      REDIS[Redis]
      PG[Postgres n8n]
    end

    subgraph Cloud_Services
      TIDB[TiDB Cloud]
      R2[Cloudflare R2]
      PAY[Pasarela]
    end

    VP --> RP
    VC --> RP
    RP --> API
    API --> TIDB
    API --> R2
    API --> PAY
    PAY --> API
    API --> N8
    N8 --> REDIS
    N8 --> PG
    NW --> REDIS
    NW --> PG
```

---

## 4. Principios de ingenieria (heredados de prototype/prototype2)

1. **Contenido en runtime** (DB/R2), no en archivos del front.
2. **Estructura en codigo** (PR, preview, merge, deploy).
3. **Contrato de contenido versionado** (`schemaVersion`, tipos `hero.v1`).
4. **Media segura** por presigned URLs.
5. **Publicacion transaccional** con auditoria.
6. **RBAC multisitio** real, no solo rutas con `siteId`.
7. **Idempotencia y deduplicacion** para pagos/webhooks/eventos.

---

## 5. Alcance funcional completo

| Area | Funcionalidad | Resultado |
|---|---|---|
| Sitio web | Inicio, Servicios, Consulta Online, Contacto, Gracias, Legales | Presencia profesional y conversion |
| CMS | Edicion de bloques, draft/publish, preview | Cambios sin deploy |
| Formulario | Preguntas detalladas, validaciones, consentimiento | Leads de calidad |
| Pagos | Checkout, confirmacion webhook, estado de pago | Cobro confiable |
| Media | Subida segura a R2 con metadata | Escalable y segura |
| Automatizacion | n8n para correos, alertas y reportes | Operacion eficiente |
| Analitica | GTM + GA4 + Meta con eventos de conversion | Medicion real de negocio |
| Seguridad | RBAC, JWT, CORS, rate limit, auditoria | Hardening de produccion |

---

## 6. Flujos de negocio y tecnicos

## 6.1 Flujo de contenido (sin deploy)

```mermaid
sequenceDiagram
    participant Ed as Editor CMS
    participant Cms as CMS
    participant Api as API
    participant Db as TiDB
    participant Front as Front Publico

    Ed->>Cms: Edita contenido
    Cms->>Api: PUT draft
    Api->>Db: Guarda page_version draft
    Ed->>Cms: Publicar
    Cms->>Api: POST publish
    Api->>Db: Transaccion actualiza published_version
    Front->>Api: GET contenido publico
    Api->>Front: Nuevo contenido runtime
```

## 6.2 Flujo de imagen (R2)

```mermaid
sequenceDiagram
    participant Cms as CMS
    participant Api as API
    participant R2 as Cloudflare R2
    participant Db as TiDB

    Cms->>Api: Solicita presign
    Api->>Cms: URL firmada + object key
    Cms->>R2: PUT archivo directo
    Cms->>Api: complete-upload
    Api->>Db: Guarda metadata asset
```

## 6.3 Flujo de pago confiable

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Front
    participant Api as API
    participant Pg as Pasarela
    participant Db as TiDB
    participant N as n8n
    participant A as Analytics

    U->>F: Envia formulario
    F->>Api: POST lead
    Api->>Db: Guarda lead
    U->>F: Inicia pago
    F->>Api: create-intent
    Api->>Db: Guarda payment_intent (idempotent)
    Api->>Pg: Crear orden/transaccion
    Pg->>Api: Webhook firmado
    Api->>Db: Valida firma + dedupe + confirma pago
    Api->>Db: Inserta evento outbox
    Api->>N: Dispara automatizacion
    F->>A: purchase / generate_lead
```

---

## 7. Modelo de datos (esquema objetivo)

## 7.1 Tablas principales

| Tabla | Uso |
|---|---|
| `sites` | Sitios/tenants |
| `users` | Usuarios internos |
| `site_members` | Permisos por sitio |
| `pages` | Registro de paginas por sitio |
| `page_versions` | Versionado draft/published |
| `assets` | Metadata de media en R2 |
| `leads` | Formularios recibidos |
| `payment_intents` | Intentos de pago idempotentes |
| `payments` | Pagos confirmados |
| `payment_webhooks` | Webhooks deduplicados |
| `outbox_events` | Integracion confiable con n8n |
| `automation_runs` | Historial de ejecucion n8n |
| `audit_log` | Trazabilidad de cambios |

## 7.2 DDL de referencia (resumen)

```sql
CREATE TABLE sites (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  slug VARCHAR(80) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  domain VARCHAR(255) NULL,
  vercel_prod_url VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  email VARCHAR(180) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_members (
  site_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  role ENUM('owner','admin','editor','viewer') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (site_id, user_id)
);

CREATE TABLE pages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  site_id BIGINT NOT NULL,
  slug VARCHAR(120) NOT NULL,
  draft_version_id BIGINT NULL,
  published_version_id BIGINT NULL,
  version_lock INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_site_slug (site_id, slug)
);

CREATE TABLE page_versions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  page_id BIGINT NOT NULL,
  status ENUM('draft','published','archived') NOT NULL,
  schema_version INT NOT NULL,
  version_num INT NOT NULL,
  content_json JSON NOT NULL,
  created_by BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_page_ver (page_id, version_num)
);

CREATE TABLE assets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  site_id BIGINT NOT NULL,
  r2_bucket VARCHAR(120) NOT NULL,
  r2_key VARCHAR(600) NOT NULL,
  content_type VARCHAR(100) NOT NULL,
  bytes BIGINT NULL,
  checksum_sha256 CHAR(64) NULL,
  created_by BIGINT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_bucket_key (r2_bucket, r2_key)
);

CREATE TABLE leads (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  site_id BIGINT NOT NULL,
  full_name VARCHAR(160) NOT NULL,
  email VARCHAR(180) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  district VARCHAR(120) NULL,
  service_type VARCHAR(120) NOT NULL,
  payload_json JSON NOT NULL,
  status ENUM('new','in_review','closed') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE payment_intents (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  site_id BIGINT NOT NULL,
  lead_id BIGINT NOT NULL,
  provider ENUM('culqi','mercadopago') NOT NULL,
  provider_intent_id VARCHAR(120) NULL,
  idempotency_key VARCHAR(120) NOT NULL UNIQUE,
  amount_pen DECIMAL(10,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'PEN',
  status ENUM('created','pending','succeeded','failed','expired') NOT NULL DEFAULT 'created',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_provider_intent (provider, provider_intent_id)
);

CREATE TABLE payments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  payment_intent_id BIGINT NOT NULL UNIQUE,
  provider_payment_id VARCHAR(120) NOT NULL UNIQUE,
  status ENUM('succeeded','failed','refunded') NOT NULL,
  paid_at TIMESTAMP NULL,
  amount_pen DECIMAL(10,2) NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'PEN',
  raw_json JSON NOT NULL
);

CREATE TABLE payment_webhooks (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  provider ENUM('culqi','mercadopago') NOT NULL,
  provider_event_id VARCHAR(120) NOT NULL,
  signature_valid BOOLEAN NOT NULL,
  payload_json JSON NOT NULL,
  received_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  processed_at TIMESTAMP NULL,
  UNIQUE KEY uq_provider_event (provider, provider_event_id)
);

CREATE TABLE outbox_events (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  event_type VARCHAR(80) NOT NULL,
  aggregate_type VARCHAR(80) NOT NULL,
  aggregate_id VARCHAR(120) NOT NULL,
  payload_json JSON NOT NULL,
  status ENUM('pending','processing','sent','failed') NOT NULL DEFAULT 'pending',
  retry_count INT NOT NULL DEFAULT 0,
  next_retry_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  sent_at TIMESTAMP NULL
);

CREATE TABLE automation_runs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  outbox_event_id BIGINT NOT NULL,
  workflow_name VARCHAR(120) NOT NULL,
  execution_id VARCHAR(120) NULL,
  status ENUM('ok','failed') NOT NULL,
  error_text TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_log (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  site_id BIGINT NOT NULL,
  actor VARCHAR(120) NOT NULL,
  action VARCHAR(80) NOT NULL,
  entity VARCHAR(80) NOT NULL,
  entity_id BIGINT NULL,
  before_json JSON NULL,
  after_json JSON NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

---

## 8. Contratos de contenido y eventos

## 8.1 Contrato de contenido

```json
{
  "schemaVersion": 1,
  "page": "consulta-online",
  "blocks": [
    {
      "id": "hero-main",
      "type": "hero.v1",
      "order": 1,
      "enabled": true,
      "data": {
        "title": "Asesoria en tramites de agua y desague",
        "subtitle": "Consulta pagada online"
      }
    },
    {
      "id": "services-main",
      "type": "services.v1",
      "order": 2,
      "enabled": true,
      "data": {
        "layoutVariant": "cards-a",
        "items": []
      }
    }
  ]
}
```

Reglas:
1. Siempre `schemaVersion`.
2. `type` siempre versionado.
3. No guardar componentes React ni funciones en DB.
4. `iconKey` en data, no objetos de librerias UI.

## 8.2 Contrato de eventos de conversion

```json
{
  "schemaVersion": 1,
  "event": "consult_form_submitted",
  "leadId": "LEAD-20260224-001",
  "siteSlug": "agua-lima",
  "serviceType": "tramite_agua",
  "timestamp": "2026-02-24T18:00:00Z"
}
```

```json
{
  "schemaVersion": 1,
  "event": "consult_payment_completed",
  "transactionId": "PAY-20260224-0091",
  "value": 120.0,
  "currency": "PEN",
  "provider": "culqi",
  "timestamp": "2026-02-24T18:05:00Z"
}
```

---

## 9. API objetivo

| Metodo | Endpoint | Uso |
|---|---|---|
| GET | `/public/:siteSlug/pages/:pageSlug` | Obtener contenido publicado |
| POST | `/public/:siteSlug/leads` | Crear lead/formulario |
| POST | `/public/:siteSlug/payments/create-intent` | Crear intento de pago |
| GET | `/public/payments/:intentId/status` | Estado de pago |
| POST | `/webhooks/culqi` | Webhook de Culqi |
| POST | `/webhooks/mercadopago` | Webhook de Mercado Pago |
| GET | `/admin/sites/:siteId/pages/:slug/draft` | Leer draft |
| PUT | `/admin/sites/:siteId/pages/:slug/draft` | Guardar draft |
| POST | `/admin/sites/:siteId/pages/:slug/publish` | Publicar contenido |
| POST | `/admin/assets/presign-upload` | Generar URL firmada R2 |
| POST | `/admin/assets/complete-upload` | Confirmar metadata de asset |
| POST | `/admin/github/create-structural-pr` | Flujo opcional de cambios estructurales |

---

## 10. n8n en Hostinger VPS

## 10.1 Que hara n8n

| Workflow | Trigger | Accion |
|---|---|---|
| `lead-notify` | `lead.created` | Correo interno + confirmacion cliente |
| `payment-success` | `payment.completed` | Correo de confirmacion + aviso interno |
| `payment-failed` | `payment.failed` | Alerta para recuperacion comercial |
| `daily-summary` | Cron diario | Resumen de leads/pagos/conversiones |
| `ops-alerts` | Eventos de error | Alertas de fallos operativos |

## 10.2 Reglas de diseno confiable
1. n8n no define la verdad de pago; la verdad esta en API + DB.
2. Integracion API->n8n via `outbox_events`.
3. Retries con backoff y dedupe por `aggregate_id`.
4. En alta carga usar queue mode (Redis + Postgres).

---

## 11. Cloudflare R2: almacenamiento pago al crecer

## 11.1 Regla operativa
1. Comenzar con cuota free de R2 Standard.
2. Al superar cuota, continuar en modelo pago por uso.
3. Usar custom domain (`media.tudominio.com`) en produccion.
4. Upload browser solo por presigned URL + CORS correcto.

## 11.2 Formula de costo mensual (R2 Standard)

```text
Costo = max(0, GB-10)*0.015
      + max(0, ClassA-1M)/1M*4.5
      + max(0, ClassB-10M)/1M*0.36
```

Ejemplo:
1. 100 GB / 2M Class A / 50M Class B.
2. Total aproximado: USD 20.25/mes.

---

## 12. Medicion de conversiones (obligatoria)

## 12.1 Mapa de eventos

| Evento de negocio | GA4 | Meta |
|---|---|---|
| Formulario enviado | `generate_lead` | `Lead` |
| Pago completado | `purchase` | `Purchase` |

## 12.2 Regla anti-duplicacion
1. `purchase` solo despues de confirmacion server-side.
2. `transaction_id` unico por pago.
3. Si existe integracion server events, dedupe con `event_id`.

## 12.3 QA de analitica
1. GTM Preview.
2. GA4 Realtime + DebugView.
3. Meta Events Manager Test Events.
4. Validacion de parametros de valor/moneda/transaccion.

---

## 13. Seguridad y cumplimiento

## 13.1 Seguridad tecnica
1. RBAC por sitio (`site_members`).
2. JWT corto + sesiones seguras admin.
3. Validacion fuerte de payload (Zod/DTO).
4. CORS allowlist estricta.
5. Rate-limit por endpoint/IP.
6. Webhooks firmados y deduplicados.
7. Auditoria obligatoria en cambios criticos.
8. Secrets fuera de codigo.

## 13.2 Cumplimiento legal minimo (Peru)
1. Politica de privacidad.
2. Terminos y condiciones.
3. Consentimiento expreso en formulario.
4. Libro de Reclamaciones virtual.
5. Gestion de reclamos segun plazo legal vigente.

---

## 14. Operacion, observabilidad y continuidad

## 14.1 Observabilidad

| Dominio | Medida |
|---|---|
| API | Latencia p95, error rate, throughput |
| DB | RU, conexiones, errores de quota |
| R2 | Class A/B, almacenamiento, errores |
| n8n | ejecuciones, pendientes, fallas por workflow |
| Negocio | leads diarios, pagos, conversion rate |

## 14.2 Backups y recuperacion
1. Snapshot VPS diario.
2. Backup logico de DB periodico.
3. Export versionado de workflows n8n.
4. Prueba de restore mensual.

---

## 15. Fases de ejecucion

| Fase | Duracion estimada | Entregable |
|---|---:|---|
| F0 Descubrimiento | 3-4 dias | Alcance, contratos, plan tecnico |
| F1 Infra | 4-6 dias | VPS, DNS, TLS, entornos |
| F2 Backend core | 7-10 dias | API, authz, leads, pagos, webhooks |
| F3 CMS | 6-8 dias | Draft/publish, preview, editor |
| F4 Front publico | 6-8 dias | Paginas y UX final |
| F5 Media R2 | 3-4 dias | Presigned uploads y metadata |
| F6 n8n | 4-6 dias | Workflows operativos |
| F7 Analitica | 3-5 dias | GTM/GA4/Meta validados |
| F8 Hardening + go-live | 5-7 dias | QA E2E, salida produccion |
| F9 Hypercare | 7-14 dias | Soporte inicial |

Tiempo total: **41 a 62 dias calendario** (segun aprobaciones y pasarela).

---

## 16. Riesgos y mitigaciones

| Riesgo | Efecto | Mitigacion |
|---|---|---|
| Acceso cruzado entre sitios | Incidente de seguridad | RBAC + validacion por `site_id` |
| Doble cobro/evento | Perdida economica y ruido analitico | Idempotencia + dedupe webhook |
| Quota TiDB agotada | Throttling y fallos | Alertas + limites por endpoint + cache |
| CORS mal configurado en R2 | Uploads fallidos | Politica CORS por ambiente + pruebas |
| n8n saturado | Retrasos operativos | Queue mode + workers + backoff |
| SPOF en un solo VPS | Caida global API/n8n | Snapshots + plan de split a 2 VPS |

---

## 17. Criterios de aceptacion final

1. El formulario crea lead y genera notificaciones.
2. El pago se confirma por webhook firmado y queda en DB.
3. La pagina de gracias se muestra tras pago confirmado.
4. `generate_lead` y `purchase` se registran correctamente.
5. El CMS publica contenido sin deploy.
6. Upload de media funciona con R2 presigned URL.
7. Logs, auditoria y trazabilidad operan correctamente.
8. Entrega completa de accesos bajo propiedad del cliente.

---

## 18. Checklist de arranque

1. Confirmar pasarela principal (`Culqi` o `Mercado Pago`).
2. Crear y transferir cuentas bajo propiedad del cliente.
3. Definir precio de consulta y politicas comerciales.
4. Entregar branding, copys y contenido legal.
5. Crear subdominios y DNS requeridos.
6. Acordar SLA de soporte post-lanzamiento.

---

## 19. Fuentes oficiales consultadas

- Vercel limits: https://vercel.com/docs/limits  
- Vercel cron usage/pricing: https://vercel.com/docs/cron-jobs/usage-and-pricing  
- Vercel functions limitations: https://vercel.com/docs/functions/limitations  
- Vercel GitHub integration: https://vercel.com/docs/deployments/git/vercel-for-github  
- Next Draft Mode: https://nextjs.org/docs/app/guides/draft-mode  
- Next caching/revalidating: https://nextjs.org/docs/app/getting-started/caching-and-revalidating  
- TiDB spend limit: https://docs.pingcap.com/tidbcloud/manage-serverless-spend-limit/  
- TiDB serverless FAQs: https://docs.pingcap.com/tidbcloud/serverless-faqs  
- TiDB branching: https://docs.pingcap.com/tidbcloud/branch-overview  
- TiDB secure connections: https://docs.pingcap.com/tidbcloud/secure-connections-to-serverless-clusters/  
- TiDB serverless driver: https://docs.pingcap.com/tidb/dev/serverless-driver/  
- Cloudflare R2 pricing: https://developers.cloudflare.com/r2/pricing/  
- Cloudflare R2 limits: https://developers.cloudflare.com/r2/platform/limits/  
- Cloudflare R2 public buckets: https://developers.cloudflare.com/r2/data-access/public-buckets/  
- Cloudflare R2 storage classes: https://developers.cloudflare.com/r2/buckets/storage-classes/  
- Cloudflare R2 CORS: https://developers.cloudflare.com/r2/buckets/cors/  
- Cloudflare R2 presigned URLs: https://developers.cloudflare.com/r2/api/s3/presigned-urls/  
- Cloudflare R2 S3 endpoint: https://developers.cloudflare.com/r2/get-started/s3/  
- Hostinger Node.js CloudPanel: https://support.hostinger.com/en/articles/9553137-how-to-set-up-a-node-js-application-using-hostinger-cloudpanel  
- Hostinger Docker Manager VPS: https://www.hostinger.com/support/12040789-hostinger-docker-manager-for-vps-simplify-your-container-deployments  
- Hostinger self-hosted n8n: https://www.hostinger.com/self-hosted-n8n  
- Hostinger payment methods: https://support.hostinger.com/en/articles/1583236-what-payment-methods-are-available-at-hostinger  
- Hostinger VPS backups: https://www.hostinger.com/support/1583232-how-to-back-up-or-restore-a-vps-at-hostinger/  
- n8n queue mode: https://docs.n8n.io/hosting/scaling/queue-mode/  
- n8n supported databases: https://docs.n8n.io/hosting/configuration/supported-databases-settings/  
- n8n encryption key: https://docs.n8n.io/hosting/configuration/configuration-examples/encryption-key/  
- n8n docker compose: https://docs.n8n.io/hosting/installation/server-setups/docker-compose/  
- n8n community features: https://docs.n8n.io/hosting/community-edition-features/  
- Culqi docs: https://docs.culqi.com/es/documentacion/  
- Culqi webhooks: https://docs.culqi.com/es/documentacion/pagos-online/webhooks/  
- Culqi pricing: https://culqi.com/  
- Mercado Pago online payments: https://www.mercadopago.com.pe/developers/es/docs/online-payments  
- Mercado Pago webhooks: https://www.mercadopago.com.pe/developers/en/docs/checkout-api/additional-content/your-integrations/notifications/webhooks  
- GA4 event reference: https://developers.google.com/analytics/devguides/collection/ga4/reference/events  
- GA4 ecommerce setup: https://developers.google.com/analytics/devguides/collection/ga4/set-up-ecommerce  
- GTM dataLayer: https://developers.google.com/tag-platform/tag-manager/datalayer  
- Meta Conversions API: https://www.facebook.com/business/help/AboutConversionsAPI  
- Meta domain verification: https://www.facebook.com/help/1287147125099160/  
- Ley 29733: https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/243470-29733  
- Reglamento LPDP (DS 016-2024-JUS): https://www.gob.pe/institucion/anpd/normas-legales/6554453-n-016-2024-jus  
- Libro de Reclamaciones (INDECOPI): https://www.gob.pe/institucion/indecopi/campa%C3%B1as/65149-libro-de-reclamaciones-todo-lo-que-debe-saber-antes-de-solicitarlo  

---

## 20. Resultado final en una frase

Estas construyendo **Ciaphas Studio Platform**: una plataforma multi-sitio en Next.js con CMS central, backend+n8n en Hostinger VPS, datos en TiDB, media escalable en Cloudflare R2 y conversiones auditables end-to-end para consultas pagadas.

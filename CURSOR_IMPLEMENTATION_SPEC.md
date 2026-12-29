# MY SMART HOME — COMPLETE MASTER IMPLEMENTATION SPECIFICATION

Repository: ravivenkateshs1994/my-smart-home
Version: 1.0
This is the single authoritative implementation specification for Cursor. Preserve it as the source of truth.

## 1. Objective

Build a genuine, secure and extensible personal IoT smart-home platform, not a visual prototype. It must integrate actual devices through supported APIs, expose real device state and commands, and support rooms, scenes, automations, schedules, notifications, history, vacuum configuration and maps.

Initial access is home Wi-Fi only. Architect for secure remote access later without exposing Home Assistant or arbitrary backend ports publicly.

## 2. Non-negotiable rules

1. Inspect the complete repository before modifying it.
2. Preserve the existing React + TypeScript + Vite frontend, design, navigation and working functionality.
3. Do not replace the frontend framework or redesign unrelated UI.
4. Never create fake device states, maps, histories or successful commands.
5. Never hardcode guessed Home Assistant entity IDs or Tuya device IDs.
6. Never expose Home Assistant or Tuya credentials to browser code or commit secrets.
7. Never expose arbitrary Home Assistant service execution to frontend callers.
8. Never use undocumented APIs, reverse engineer Smart Life traffic or invent SDK packages.
9. Discover capabilities dynamically. Report unsupported/unknown features honestly.
10. Separate device adapters from business logic.
11. Validate external input at runtime.
12. Use versioned database migrations and automated tests.
13. Do not claim hardware verification without actual hardware testing.
14. Destructive map operations require explicit confirmation.
15. Do not enable paid services without explaining requirements and costs.
16. Ask focused questions where a requirement cannot be determined.
17. Implement one phase at a time. Stop for approval after each phase.
18. A route or UI control alone does not make a feature complete.
19. Do not silently change requirements or architecture.
20. If an API cannot support a feature, document the precise limitation and a verified alternative.

Capability states: supported, unsupported, unknown, unavailable, requires_cloud, requires_native_sdk.

## 3. Confirmed hardware and account details

### Eureka Forbes vacuum
- Product: Eureka Forbes Robo LVac Voice Nuo.
- Product reference: GFCDFRLVVN0000.
- Controlling app: Smart Life.
- Smart Life account region: India.
- Advertised capabilities include laser navigation, real-time mapping, room zoning, no-go zones, spot cleaning, wet/dry cleaning, multi-floor mapping, auto recharge and resume.

These are advertised product capabilities, not proof that third-party APIs expose them. Distinguish manufacturer, Smart Life, Tuya cloud, Home Assistant and My Smart Home verified capabilities.

GFCDFRLVVN0000 is a product reference, NOT a Tuya device ID. Obtain the actual Tuya device ID through authorized account/device linking.

### Xiaomi speaker
- Model: QBH4202IN.
- Product: Xiaomi Smart Speaker 12W.
- Known characteristics: Wi-Fi, Bluetooth, Google Assistant and physical controls.
- Google Cast compatibility must be verified on the actual unit. Google Assistant compatibility alone does not prove Cast support.

### Xiaomi TV
- Device: Xiaomi Mi TV 4A Pro.
- Platform: Android TV.
- Initial candidate: Home Assistant Android TV Remote.
- Google Cast may also be available, subject to discovery.

### Home Assistant hardware
The user has not yet installed or purchased Home Assistant hardware and has no confirmed always-on server, NAS or Raspberry Pi. Target deployment is Home Assistant Green or another compatible Home Assistant OS installation. Use mocks until hardware is available.

## 4. Functional requirements

Devices: discovery, status, availability, capabilities, control, room assignment, refresh, diagnostics and command history.

Rooms: create, rename, delete, assign/remove/move devices, room status and supported group control.

Scenes: templates for Movie Mode, Good Night, Good Morning, Away Mode, Cleaning Mode and All Devices Off. Templates must not be hardcoded active scenes.

Automations: time, recurring time, device state/availability, vacuum state, cleaning completion, schedule and future sensor triggers. Conditions include device state, time, weekday, room state, availability and numeric thresholds. Actions include device command, scene, notification, delay and sequential actions.

Schedules: one-time, daily, weekdays, custom recurrence, timezone, enable/disable and history.

Notifications: in-app alerts for device online/offline, vacuum start/completion/low battery/errors, automation failures, schedule execution and integration disconnection. Future push/email delivery must be distinguished from in-app delivery.

Persistence: device and room preferences, vacuum settings, scenes, automations, schedules, notification preferences, cleaning history and activity history. Live device state must come from integrations, not stale database values.

## 5. Architecture

React frontend -> authenticated application API -> Node.js + TypeScript backend -> device adapter layer -> Home Assistant REST/WebSocket and optional Tuya Cloud API.

Home Assistant is the primary IoT integration hub. It integrates Android TV Remote, Google Cast and Tuya/Smart Life. SQLite stores application configuration, history and persistent definitions.

Backend owns credentials, business logic, validation, orchestration and persistence. Frontend never communicates directly with device APIs. Direct integrations can be added behind adapters without changing frontend contracts.

## 6. Technology stack

- Node.js LTS, TypeScript strict mode, Express.
- Zod or equivalent runtime validation.
- SQLite with versioned migrations.
- Structured logging.
- Home Assistant REST and WebSocket APIs.
- Existing React + TypeScript + Vite frontend.
- Vitest or Node test runner.
- Docker and Home Assistant add-on deployment.

Use compatible dependency versions. Avoid unnecessary dependencies and TypeScript any.

## 7. Repository structure

Preserve the existing frontend. Organize backend approximately as:

backend/
  package.json, tsconfig.json, .env.example, .gitignore, README.md
  src/index.ts, app.ts
  src/config/env.ts, constants.ts
  src/api/routes/{health,devices,rooms,scenes,automations,schedules,notifications,vacuum,settings,activity,integrations}.routes.ts
  src/api/middleware/{authentication,authorization,error-handler,request-id,rate-limit,validation}.ts
  src/core/{errors,events,logger,types}/
  src/integrations/home-assistant/{ha-client,ha-rest-client,ha-websocket-client,ha-event-listener,ha-entity-discovery,ha-service-registry}.ts
  src/integrations/tuya/{tuya-client,tuya-auth,tuya-signing,tuya-capability-discovery,tuya-vacuum-adapter,tuya-cloud-map-adapter}.ts
  src/integrations/devices/{device-adapter.interface,device-registry,capability-registry}.ts
  src/modules/{devices,rooms,scenes,automations,schedules,notifications,vacuum,activity,settings}/
  src/database/{connection.ts,migrations/,repositories/}
  src/jobs/{scheduler,automation-worker,notification-worker,cleanup-worker}.ts
  src/security/{secret-store,token-manager,audit-log}.ts
  src/utils/{date,validation,retry}.ts
  tests/{unit,integration,contract,fixtures}/

docs/
  implementation-audit.md
  architecture.md
  implementation-status.md
  api-reference.md
  device-integrations.md
  vacuum-capabilities.md
  security.md
  deployment.md
  troubleshooting.md
  decisions/

Only create/reorganize files as needed. Do not disturb unrelated frontend files.

## 8. Implementation phases

Implement phases sequentially. At each phase end, run relevant tests, TypeScript checks and build; report files, results and limitations; stop and wait for approval.

### PHASE 0 — Repository audit
Inspect frontend/backend, routes, components, styling, state, demo data, device controls, dependencies, environment, scripts, CI and deployment. Check .env loading and Express/type compatibility. Create:
- docs/implementation-audit.md
- docs/architecture.md
- docs/implementation-status.md

Do not modify application functionality. Stop and report.

### PHASE 1 — Backend foundation
Implement Express app, config validation, logging, request IDs, centralized errors, graceful shutdown, timeouts, health/readiness/version endpoints.

Environment:
APP_ENV=
HOST=
PORT=
HA_URL=
HA_TOKEN=
DATABASE_PATH=
LOG_LEVEL=

Endpoints:
GET /api/v1/health
GET /api/v1/ready
GET /api/v1/version

Health must work without Home Assistant. Readiness reports dependencies separately. Secrets never appear in logs.

### PHASE 2 — Home Assistant REST and WebSocket
Implement authentication, entity discovery, state reads, event subscriptions, reconnect, timeouts, errors, service execution and state cache. Prevent duplicate subscriptions. Use exponential backoff with jitter.

### PHASE 3 — Device discovery and capability registry
Device fields: id, integration, integrationDeviceId, name, manufacturer, model, firmwareVersion, areaId, online, currentState, lastSeen, capabilities, createdAt, updatedAt.

Capability fields: identifier, support state, source integration, operation, input schema, allowed values, last verified time and unsupported reason.

Endpoints:
GET /api/v1/devices
GET /api/v1/devices/:deviceId
GET /api/v1/devices/:deviceId/capabilities
POST /api/v1/devices/discover
POST /api/v1/devices/:deviceId/refresh

No hardcoded inventory or IDs.

### PHASE 4 — Device command execution
Validate device, integration, capability and parameters; execute; record; await acknowledgement; refresh state; return accurate status. Support accepted, confirmed, failed, timeout, unsupported, unavailable and unknown. Do not equate HTTP acceptance with physical completion.

### PHASE 5 — Rooms
Persistent room fields: id, name, description, icon, sortOrder, createdAt, updatedAt.

Endpoints:
GET/POST /api/v1/rooms
GET/PATCH/DELETE /api/v1/rooms/:roomId
PUT /api/v1/rooms/:roomId/devices

Support safe Home Assistant area reconciliation and prevent duplicate rooms.

### PHASE 6 — Scenes
Persist ordered actions, delays, parameters and failure policies. Validate entire scene before execution. Track individual results; do not claim atomic rollback of physical actions.

Endpoints:
GET/POST /api/v1/scenes
GET/PATCH/DELETE /api/v1/scenes/:sceneId
POST /api/v1/scenes/:sceneId/execute

### PHASE 7 — Automations
Triggers: time, recurring time, device state/availability, vacuum state, cleaning completion, scene and sensor events.
Conditions: device state, time, weekday, room state, availability and numeric thresholds.
Actions: device command, scene, notification, delay and sequential actions.

Persist and restore enabled automations. Prevent duplicate execution, loops, excessive frequency and unbounded runtime. Never execute arbitrary JavaScript.

Endpoints:
GET/POST /api/v1/automations
GET/PATCH/DELETE /api/v1/automations/:automationId
POST /api/v1/automations/:automationId/test
POST /api/v1/automations/:automationId/enable
POST /api/v1/automations/:automationId/disable
GET /api/v1/automations/:automationId/runs

### PHASE 8 — Schedules
Support one-time, daily, weekdays, custom recurrence, timezone, next/last run, enable/disable and history. Default Asia/Kolkata. Prevent duplicate execution and document missed-run behaviour.

Endpoints:
GET/POST /api/v1/schedules
GET/PATCH/DELETE /api/v1/schedules/:scheduleId
POST /api/v1/schedules/:scheduleId/run
GET /api/v1/schedules/:scheduleId/history

### PHASE 9 — Notifications and activity
Persist notification type, title, message, deviceId, relatedEntityId, read, createdAt and metadata. Provide unread count, mark read/all, delete and filters. Use SSE or WebSocket for live updates. Activity logs cover user actions, commands, scenes, automations, schedules, integration failures and configuration changes. Never log secrets.

Endpoints:
GET /api/v1/notifications
GET /api/v1/notifications/unread-count
PATCH /api/v1/notifications/:notificationId/read
POST /api/v1/notifications/read-all
DELETE /api/v1/notifications/:notificationId
GET /api/v1/activity

### PHASE 10 — Advanced vacuum integration
Implement capability discovery, real controls, suction/water-flow/modes, room/zone selection, map retrieval/viewing, history and preferences. Map editing only through verified supported APIs.

### PHASE 11 — Frontend integration
Connect existing UI through a centralized typed API client. Preserve design. Remove demo behaviour only when corresponding real API exists. Provide loading, error, empty and accurate availability states. Never show fake success.

### PHASE 12 — Home Assistant add-on and deployment
Create Dockerfile, config.yaml, run.sh, repository metadata, persistent storage, Ingress, health checks and startup/shutdown handling. Respect Ingress path and X-Ingress-Path; test subpath routing. Do not expose backend ports publicly. Actual add-on deployment must be tested before claiming completion.

## 9. Home Assistant REST API

Base URL: http://HOME_ASSISTANT_HOST:8123 (use HTTPS where available).
Authentication: Authorization: Bearer HOME_ASSISTANT_TOKEN.

GET /api/states — all entity states.
GET /api/states/{entity_id} — one entity.
POST /api/services/{domain}/{service} — service invocation.
GET /api/config — HA version, timezone and relevant configuration.

Example service body:
{
  "entity_id": "media_player.example",
  "volume_level": 0.4
}

Only invoke allowlisted services. Handle 400, 401, 403, 404, 500, 502, 503, timeout and network failures. Never report confirmed physical execution solely from HTTP 200.

## 10. Home Assistant WebSocket API

Connection: ws://HOME_ASSISTANT_HOST:8123/api/websocket; use WSS for secure deployments.

Wait for auth_required, then send:
{
  "type": "auth",
  "access_token": "SERVER_SIDE_TOKEN"
}

Handle auth_ok and auth_invalid.

Subscribe to state changes:
{
  "id": 1,
  "type": "subscribe_events",
  "event_type": "state_changed"
}

Process entity_id, old_state, new_state, attributes, last_changed and last_updated.

Get states:
{"id":2,"type":"get_states"}

Call service:
{
  "id": 3,
  "type": "call_service",
  "domain": "vacuum",
  "service": "start",
  "service_data": {"entity_id":"vacuum.example"}
}

Use unique command IDs. Reconnect with exponential backoff and jitter, restore subscriptions, deduplicate events and clean up resources.

## 11. Device adapter architecture

Common adapter interface:
- discoverDevices()
- discoverCapabilities()
- getStatus()
- executeCommand()
- subscribeToEvents()
- getDiagnostics()
- healthCheck()

Adapters:
- HomeAssistantDeviceAdapter
- TuyaCloudVacuumAdapter
- AndroidTVRemoteAdapter
- GoogleCastAdapter

Business logic must not depend on integration-specific details. Use a registry to select adapters. Each adapter implements only verified operations.

## 12. Eureka Forbes Robo LVac Voice Nuo

Exact product reference: GFCDFRLVVN0000. Smart Life region: India.

### Primary integration
Use official Home Assistant Tuya integration, domain tuya. User links Smart Life through Home Assistant. Do not create a separate Smart Life password login.

Discover all entities and inspect entity IDs/domains, attributes, supported features, services, select/number/switch/sensor/button/binary_sensor entities and device diagnostics. Do not assume one vacuum entity contains all controls.

### Capability identifiers
- vacuum.start
- vacuum.pause
- vacuum.resume
- vacuum.stop
- vacuum.return_to_base
- vacuum.locate
- vacuum.suction
- vacuum.water_flow
- vacuum.cleaning_mode
- vacuum.room_selection
- vacuum.zone_selection
- vacuum.spot_clean
- vacuum.map.live
- vacuum.map.saved
- vacuum.map.history
- vacuum.map.rename
- vacuum.map.room.rename
- vacuum.map.room.split
- vacuum.map.room.merge
- vacuum.map.room.boundary.edit
- vacuum.map.zone.create
- vacuum.map.zone.update
- vacuum.map.zone.delete
- vacuum.map.virtual_wall.create
- vacuum.map.virtual_wall.delete
- vacuum.multi_floor

Each capability has its own support state.

### Home Assistant vacuum services
Domain vacuum; candidate services: start, pause, stop, return_to_base, set_fan_speed, send_command, clean_spot and clean_area. Use only when actual entity supports them.

### Suction
Discover actual fan-speed options. Quiet/Standard/Strong/Max are examples only, not guaranteed. Use vacuum.set_fan_speed if supported, otherwise the actual select/number entity service. Validate and read back.

### Water flow
Discover through select/number entities or verified Tuya product functions/status. Low/Medium/High are examples only. Validate and read back. Do not invent entities.

### Cleaning modes
Discover actual modes. Vacuum, mop, vacuum-and-mop, spot and auto are examples only.

### Room and zone cleaning
Discover segment IDs, names, area selection, zone coordinates, spot cleaning and floor IDs. Persist mapping between application room ID, map room ID and device segment ID. Do not assume IDs remain stable after reset or remapping.

### Dashboard
Provide name, availability, battery, cleaning state, mode, suction, water flow, current room when available, map availability, last map sync, last cleaning result and errors. Missing values must be unavailable/unknown, never fabricated zero.

### Preferences
Persist per-room suction, water flow, mode and passes. Validate saved preferences against current capabilities before execution. Flag obsolete preferences.

### History
Persist id, deviceId, mapId, startedAt, completedAt, duration, cleanedArea, cleanedRooms, cleaningMode, suctionSetting, waterFlowSetting, result, error, source and rawReference. Do not invent values.

## 13. Tuya India Cloud API

### Confirmed configuration
Smart Life account region: India. App: Smart Life (India App Store listing).

Defaults:
TUYA_ENABLED=false
TUYA_REGION=india
TUYA_BASE_URL=https://openapi.tuyain.com
TUYA_APP_SCHEMA=smartLife
TUYA_COUNTRY_CODE=91
TUYA_CLIENT_ID=
TUYA_CLIENT_SECRET=
TUYA_DEVICE_ID=
TUYA_PROJECT_ID=
HOME_TIMEZONE=Asia/Kolkata

The India base URL is the documented Tuya India data-centre endpoint. Do not automatically switch regions.

### Credential distinction
Home Assistant Tuya linking and Tuya Cloud Development credentials are separate. HA account linking does not automatically provide Client ID, Client Secret, project ID or cloud API authorization.

Keep direct Tuya cloud disabled until the user creates and authorizes a developer project. Do not fabricate credentials or device IDs.

### Authentication
Follow current official Tuya Cloud Development authentication and request-signing documentation. Implement token acquisition/caching/refresh/expiry, signed requests, canonical request handling, HMAC-SHA256, timestamps and nonce where required, error normalization, rate-limit handling and safe retries for read-only operations.

Do not invent signing rules or use unverified signing libraries. Never log or return credentials.

### Readiness endpoint
GET /api/v1/integrations/tuya/status

Possible states: disabled, credentials_missing, configured, authenticated, permission_denied, region_mismatch, unavailable, error. Do not expose credentials.

### Initial cloud verification
Once credentials are configured:
1. Verify India endpoint connectivity.
2. Acquire and validate token.
3. Verify account authorization.
4. Retrieve linked devices through authorized APIs.
5. Identify Eureka vacuum.
6. Verify actual Tuya device ID and product ID.
7. Retrieve authorized product functions and device status.
8. Test read-only map APIs.
9. Do not issue cleaning commands or destructive map operations.

GFCDFRLVVN0000 is not a Tuya device ID.

### Documented Tuya robot-vacuum API family

Base path:
 /v1.0/users/sweepers/file/{device_id}/...

Real-time map:
GET /v1.0/users/sweepers/file/{device_id}/realtime-map

Potential map types:
- 0 layout map
- 1 path map
- 2 incremental path map
- 3 planning map

Response may include map_type and map_url. URL is temporary (one hour). Refresh expired links. Do not persist temporary URLs as permanent. Validate returned URL host and prevent arbitrary URL fetching. Preserve map type.

Saved map list:
GET /v1.0/users/sweepers/file/{device_id}/list

Query: file_type, start_time, end_time, page_no, page_size.
Documented file types: pic and collect_recode. Page starts at 1; page size maximum 1000. Response may include datas, total_count, has_more, id, extend, time and file_name. Implement pagination and preserve metadata. IDs may change after reset.

Download map:
GET /v1.0/users/sweepers/file/{device_id}/download
Query: id={map_file_id}

Response may include app_map and robot_map. Links are temporary. Download through backend. Preserve original payload. Do not assume PNG/SVG.

Rename map:
POST /v1.0/users/sweepers/file/{device_id}/file-name
Parameters: id and fileName. Require explicit confirmation.

Delete map/history:
DELETE /v1.0/users/sweepers/file/{device_id}/clean-history
Query: fileIds={id1,id2}

Destructive. Require explicit confirmation and audit logging. Do not delete local records before cloud success.

These documented file APIs establish retrieval, listing, downloading, renaming and deletion. They do not establish general-purpose room-boundary editing, virtual-wall creation or no-go-zone editing.

### Tuya Sweeper SDK
Tuya Sweeper SDK is an extension to the Tuya SmartLife App SDK, not a Node.js Express package. It supports mobile-app map/route functionality. Do not import native iOS/Android SDK into Node.js, invent a package, reverse engineer Smart Life traffic or claim the backend directly supports it. If native SDK is required for advanced editing, document platform dependencies and stop for approval.

## 14. Vacuum map management

Map viewing is a core requirement. Map editing is required where verified APIs support it.

### Map viewing
Support live map, saved maps, historical maps, cleaning route, robot position, floor selection, zoom, pan, room/zone display and refresh when data exists.

### Normalized map model
Map: id, deviceId, name, floorId, mapType, coordinateSystem, resolution, width, height, imageOrDataReference, metadata, retrievedAt, version.
Map room: id, mapId, deviceSegmentId, name, polygon, metadata.
Map zone: id, mapId, type, polygon, metadata.
Route: id, mapId, points, status, startedAt, completedAt.

Preserve original coordinates and precision. Do not assume a universal map format or coordinate system.

### Editing capabilities
- Rename map.
- Rename room.
- Split/merge rooms.
- Edit room boundaries.
- Add/remove no-go zones.
- Add/remove virtual walls.
- Save/select/delete maps.

For every operation: verify capability and map version; validate geometry/device ID; require confirmation for destructive actions; execute through verified adapter; await acknowledgement; refresh and verify; record activity. Use version checks to prevent overwriting newer maps.

Do not expose inert controls. If unsupported, show unsupported state. Never invent editing endpoints.

## 15. Xiaomi Mi TV 4A Pro

Initial integration: Home Assistant Android TV Remote, integration identifier androidtv_remote.

Discover remote and media_player entities, current activity/state, supported features and availability.

Candidate remote.send_command keys:
DPAD_UP, DPAD_DOWN, DPAD_LEFT, DPAD_RIGHT, DPAD_CENTER, BUTTON_A, BUTTON_B, BACK, HOME, MENU, INFO, SETTINGS, SEARCH, ENTER, VOLUME_UP, VOLUME_DOWN, VOLUME_MUTE, MUTE, MEDIA_PLAY_PAUSE, MEDIA_PLAY, MEDIA_PAUSE, MEDIA_NEXT, MEDIA_PREVIOUS, MEDIA_STOP, MEDIA_REWIND and MEDIA_FAST_FORWARD.

Use only verified commands.

Media player services may include media_player.volume_up, media_player.volume_down, media_player.volume_mute and media_player.volume_set.

Use supported Android TV Remote app/activity launching. Prefer verified deep links. Do not assume arbitrary package IDs work.

Some Xiaomi TVs become unavailable after power-off and may not wake via Android TV Remote. Do not guarantee remote wake; implement only verified wake methods and report limitations.

## 16. Xiaomi Smart Speaker QBH4202IN

Initial integration candidate: Home Assistant Google Cast, integration identifier cast.

Discovery:
1. Check mDNS.
2. Discover Cast devices.
3. Confirm exact model.
4. Inspect media_player entity and features.
5. Test playback, volume and mute.

If not discovered, report it, check multicast/mDNS configuration and do not create fake entities.

Potential media_player operations: media_play, media_pause, media_play_pause, media_stop, volume_set, volume_up, volume_down, volume_mute and play_media. Only expose verified operations.

Do not claim microphone access, assistant conversation access or arbitrary Google Assistant command injection.

## 17. Room management

Persistent fields: id, name, description, icon, sortOrder, createdAt, updatedAt.

Endpoints:
GET /api/v1/rooms
POST /api/v1/rooms
GET /api/v1/rooms/:roomId
PATCH /api/v1/rooms/:roomId
DELETE /api/v1/rooms/:roomId
PUT /api/v1/rooms/:roomId/devices

Support safe Home Assistant area reconciliation, device assignment, movement and room-level supported controls. Prevent duplicate rooms.

## 18. Scene management

Scene fields: id, name, description, icon, actions, enabled, createdAt, updatedAt.

Each action: target device, operation, parameters, execution order, optional delay and failure policy.

Validate all actions before execution. Track individual outcomes. Do not claim atomic rollback of physical actions.

Endpoints:
GET /api/v1/scenes
POST /api/v1/scenes
GET /api/v1/scenes/:sceneId
PATCH /api/v1/scenes/:sceneId
DELETE /api/v1/scenes/:sceneId
POST /api/v1/scenes/:sceneId/execute

## 19. Automation engine

Triggers: time, recurring time, device state/availability, vacuum started/paused/docked/error, cleaning completed, scene execution and sensor events.

Conditions: device state, time, weekday, room state, availability and numeric thresholds.

Actions: device command, scene, notification, delay and sequential actions.

Persist and restore enabled automations. Prevent duplicate execution, loops, excessive frequency and unbounded runtime. Never execute arbitrary JavaScript.

Endpoints:
GET /api/v1/automations
POST /api/v1/automations
GET /api/v1/automations/:automationId
PATCH /api/v1/automations/:automationId
DELETE /api/v1/automations/:automationId
POST /api/v1/automations/:automationId/test
POST /api/v1/automations/:automationId/enable
POST /api/v1/automations/:automationId/disable
GET /api/v1/automations/:automationId/runs

## 20. Schedules

Support one-time, daily, weekdays and custom recurrence. Use Asia/Kolkata by default. Support next/last run, enable/disable and execution history. Prevent duplicate execution and document missed-run behaviour.

Endpoints:
GET /api/v1/schedules
POST /api/v1/schedules
GET /api/v1/schedules/:scheduleId
PATCH /api/v1/schedules/:scheduleId
DELETE /api/v1/schedules/:scheduleId
POST /api/v1/schedules/:scheduleId/run
GET /api/v1/schedules/:scheduleId/history

## 21. Notifications and activity

Notification fields: id, type, title, message, deviceId, relatedEntityId, read, createdAt and metadata.

Support unread count, mark read/all, delete, filtering and retention. Use SSE or WebSocket for live updates.

Activity records user actions, commands, scene/automation/schedule execution, integration failures and configuration changes. Never log secrets.

Endpoints:
GET /api/v1/notifications
GET /api/v1/notifications/unread-count
PATCH /api/v1/notifications/:notificationId/read
POST /api/v1/notifications/read-all
DELETE /api/v1/notifications/:notificationId
GET /api/v1/activity

Do not claim external notification delivery when only an in-app record exists.

## 22. Database design

Use SQLite with migrations, transactions, constraints, indexes, foreign keys and backup strategy.

Tables:
- schema_migrations
- application_settings
- integrations
- devices
- device_capabilities
- rooms
- room_device_assignments
- scenes
- scene_actions
- automations
- automation_runs
- schedules
- schedule_runs
- notifications
- activity_logs
- vacuum_maps
- vacuum_map_rooms
- vacuum_map_zones
- vacuum_cleaning_history
- vacuum_room_preferences
- device_command_history

Do not use in-memory arrays for persistent features. Store large map data separately or in suitable structured storage. Never store unencrypted credentials in ordinary tables.

## 23. Frontend integration

Preserve current design and existing pages: Home, Devices, Rooms, Automations and Settings. Add/extend Scenes, Schedules, Notifications and Vacuum dashboard/map/controls/history.

Use a centralized typed API client with base URL configuration, timeouts, normalized errors, cancellation, authentication and real-time updates.

Home: live devices, rooms, active cleaning, recent activity, notifications.
Devices: discovered devices and capability-based controls.
Rooms: persistent rooms and assignments.
Scenes: saved scenes and execution results.
Automations: create/edit/enable/disable/history.
Schedules: create/edit/enable/disable/next run/history.
Settings: integrations, timezone and notification preferences.
Vacuum: status, battery, mode, suction, water flow, map, room/zone selection, history and supported editing.

Display connected, disconnected, unavailable, unknown, unsupported, pending and failed distinctly. Never display fake success.

## 24. Security

Implement authentication, authorization, server-side secrets, validation, rate limits, request-size limits, CORS restrictions, secure headers, audit logging, secret redaction, secure sessions and CSRF protection if cookie sessions are used.

Never expose HA_TOKEN or Tuya Client Secret, log tokens, store passwords in plaintext, permit arbitrary service execution, trust unvalidated IDs, enable wildcard production CORS or expose backend ports publicly.

For direct local access use authenticated sessions or equivalent secure authentication.

For Ingress, follow official requirements, respect ingress path and X-Ingress-Path, validate trusted proxy boundary and ensure assets/API work under a subpath.

Future remote access must use an approved private/secure access method. Do not make router port forwarding the default.

## 25. Home Assistant add-on deployment

Create:
homeassistant-addon/
  repository.yaml
  my-smart-home/
    config.yaml
    Dockerfile
    run.sh
    README.md
    rootfs/
    build.yaml

Implement metadata, supported architectures, Ingress, persistent storage, Supervisor integration where needed, health checks, startup/shutdown, secure config and versioned releases.

Configure Ingress correctly. Respect X-Ingress-Path and subpath routing. Do not expose backend publicly. Actual deployment must be tested in a supported Home Assistant environment before claiming completion.

## 26. API response contract

Success:
{
  "success": true,
  "data": {},
  "meta": {"requestId": "..."}
}

Error:
{
  "success": false,
  "error": {
    "code": "UNSUPPORTED_CAPABILITY",
    "message": "This device does not expose water-flow control.",
    "details": {}
  },
  "meta": {"requestId": "..."}
}

Use appropriate HTTP status codes. Do not return stack traces or secrets in production.

## 27. Testing and CI

Unit tests: environment validation, capability discovery, command execution, scene validation, automation conditions, schedule calculations, vacuum settings, map geometry and permissions.

Integration tests: Home Assistant mock REST server, WebSocket authentication/reconnect, device discovery, command success/failure, unsupported capability, database persistence, automation/schedule execution and notification creation.

Contract tests: request/response schemas, error format, capability representation and vacuum map representation.

GitHub Actions: dependency install, typecheck, lint, unit tests, integration tests, backend build and frontend build.

Routine CI must not require real hardware. Document separate hardware tests.

## 28. Documentation

Maintain:
- README.md
- backend/README.md
- docs/implementation-audit.md
- docs/architecture.md
- docs/implementation-status.md
- docs/api-reference.md
- docs/device-integrations.md
- docs/vacuum-capabilities.md
- docs/security.md
- docs/deployment.md
- docs/troubleshooting.md

Document installation, configuration, development, Home Assistant setup, Smart Life linking, Tuya Cloud setup, discovery, vacuum limitations, map formats, backups, deployment and troubleshooting. Never include real credentials.

## 29. Implementation reporting

After every phase report:
1. Phase and name.
2. Work completed.
3. Files created and modified.
4. Files intentionally untouched.
5. Dependencies added.
6. API endpoints implemented.
7. Migrations added.
8. Tests and results.
9. Type-check and build results.
10. Limitations.
11. Remaining tasks.

Update docs/implementation-status.md. Do not start next phase without approval.

## 30. Definition of done

Initial local deployment is complete only when:
- Backend and frontend build.
- Automated tests pass.
- Home Assistant connects.
- Devices are dynamically discovered.
- States and availability are accurate.
- Capabilities are dynamically represented.
- Supported commands execute and unsupported commands are rejected.
- Rooms persist.
- Scenes persist and execute.
- Automations persist and execute.
- Schedules persist and execute.
- Notifications and activity persist.
- Vacuum controls work where supported.
- Suction/water flow/room cleaning are verified where exposed.
- Map retrieval and rendering work where authorized.
- Map editing works only through verified APIs.
- Cleaning history is accurate.
- Frontend uses real APIs.
- Demo functionality is not presented as production functionality.
- Secrets are protected.
- Backups are documented.
- Add-on and Ingress deployment are tested.
- Limitations are documented.

## 31. First action required from Cursor

Do not implement the entire application immediately.

Start with PHASE 0 only.

Read this entire document. Inspect the complete repository. Produce the repository audit, architecture document, implementation status, dependency compatibility report, existing demo functionality inventory and recommended implementation sequence.

Do not modify application functionality.
Do not start PHASE 1.
Stop and report findings.
Wait for explicit approval.

After approval, implement exactly one phase at a time. Do not skip tests or silently change architecture.

If an API cannot support a feature, identify the exact limitation and propose a verified alternative.

**The goal is a genuine, secure and extensible IoT smart-home platform, not a visual prototype.**

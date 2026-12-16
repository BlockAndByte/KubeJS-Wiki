---
layout: wiki
title: "Check the entity renderer registry event"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Handle ClientEvents.entityRendererRegistry with the callback below.
ClientEvents.entityRendererRegistry(event =>
	console.info('CORE_ENTITY_RENDERER ' + typeof event.register))
```

## What it does

Logs `function` when the client opens registration for entity renderers. Put this listener in startup scripts even though the event belongs to `ClientEvents`. It checks the registration method without replacing anything.

---
layout: wiki
title: "Check the particle provider event"
section: Client scripts
---

**Folder** [`kubejs/client_scripts/`](index.md)

```javascript
// Handle ClientEvents.particleProviderRegistry with the callback below.
ClientEvents.particleProviderRegistry(event =>
	console.info('Particle registration ' + typeof event.register))
```

## What it does

Logs the type of `event.register` during client particle provider registration. It printed `function`. This listener leaves existing particles alone.

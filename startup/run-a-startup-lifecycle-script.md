---
layout: wiki
title: "Run a startup lifecycle script"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Run this handler during startup initialization.
StartupEvents.init(event => {
	global.auditStartupOrder = 'init'
})

// Run this handler after startup initialization.
StartupEvents.postInit(event => {
	global.auditStartupOrder += ',postInit'
})
```

## What it does

Writes the two phases to shared state in order. The server-side test reads init,postInit after startup.

---
layout: wiki
title: "Register a mob effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('mob_effect', event => {
	// Register kubejs:audit_effect with the settings below.
	event.create('kubejs:audit_effect').beneficial()
})
```

## What it does

Registers a beneficial effect in the mob effect registry.

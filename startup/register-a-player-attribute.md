---
layout: wiki
title: "Register a player attribute"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Register the content below during startup.
StartupEvents.registry('attribute', event => {
	// Register kubejs:audit_attribute with the settings below.
	event.create('kubejs:audit_attribute').range(3, 0, 10).attachToPlayers()
})
```

## What it does

Attaches a ranged attribute to players. Its default value is 3 and its range is 0 to 10.

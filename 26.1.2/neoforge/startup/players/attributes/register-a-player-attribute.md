---
title: Register a player attribute
topic_id: core.startup.register-a-player-attribute
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.register-a-player-attribute.example
section: Startup scripts
related:
  - core.startup.attribute-boolean
  - core.startup.attribute-sync
  - core.server.entity-speed-scale
  - core.server.entity-speed-total
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:audit_attribute with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:audit_attribute').range(3, 0, 10).attachToPlayers()
})
```

## What it does

Attaches a ranged attribute to players. Its default value is 3 and its range is 0 to 10.

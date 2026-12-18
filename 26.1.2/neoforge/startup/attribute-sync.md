---
title: Enable attribute synchronization
topic_id: core.startup.attribute-sync
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-sync.example
section: Startup scripts
related:
  - core.startup.attribute-monster
  - core.startup.attribute-boolean
  - core.startup.register-a-player-attribute
  - core.server.entity-speed-scale
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_sync with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_sync').range(2, 0, 10).syncable(true)
})
```

## What it does

Sets the attribute’s client synchronization flag to `true`.

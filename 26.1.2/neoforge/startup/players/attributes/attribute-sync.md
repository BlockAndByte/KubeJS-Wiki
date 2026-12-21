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

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.range(2, 0, 10)`, `.syncable(true)`.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_sync with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_sync').range(2, 0, 10).syncable(true)
})
```

## What it does

Sets the attribute’s client synchronization flag to `true`.

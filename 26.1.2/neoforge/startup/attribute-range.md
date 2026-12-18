---
title: Set an attribute range
topic_id: core.startup.attribute-range
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-range.example
section: Startup scripts
related:
  - core.server.entity-speed-total
  - core.startup.attribute-filter
  - core.server.entity-speed-base
  - core.startup.attribute-negative
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_range with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_range').range(3, 1, 9)
})
```

## What it does

Sets the default to 3, the minimum to 1 and the maximum to 9.

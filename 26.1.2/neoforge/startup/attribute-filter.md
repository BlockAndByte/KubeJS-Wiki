---
title: Select entity types for an attribute
topic_id: core.startup.attribute-filter
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-filter.example
section: Startup scripts
related:
  - core.server.entity-speed-scale
  - core.server.entity-speed-total
  - core.startup.attribute-range
  - core.server.entity-speed-base
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_filter with the settings below.
	event
		.create('kubejs:attribute_filter')
		// Value, minimum, maximum.
		.range(1, 0, 4)
		.attachTo(type => type === Java.loadClass('net.minecraft.world.entity.EntityType').CHICKEN)
})
```

## What it does

The predicate selects chickens. A chicken had the attribute, while a cow and a zombie did not.

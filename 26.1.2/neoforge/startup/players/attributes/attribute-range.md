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

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.range(3, 1, 9)`.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_range with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_range').range(3, 1, 9)
})
```

## What it does

Sets the default to 3, the minimum to 1 and the maximum to 9.

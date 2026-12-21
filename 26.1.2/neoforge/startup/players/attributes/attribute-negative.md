---
title: Set negative attribute sentiment
topic_id: core.startup.attribute-negative
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-negative.example
section: Startup scripts
related:
  - core.startup.attribute-range
  - core.server.entity-speed-base
  - core.startup.attribute-neutral
  - core.startup.attribute-positive
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.range(1, 0, 4)`, `.negativeSentiment()`.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_negative with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_negative').range(1, 0, 4).negativeSentiment()
})
```

## What it does

The positive change style is red and the negative change style is blue.

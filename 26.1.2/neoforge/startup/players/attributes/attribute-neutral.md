---
title: Set neutral attribute sentiment
topic_id: core.startup.attribute-neutral
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-neutral.example
section: Startup scripts
related:
  - core.server.entity-speed-base
  - core.startup.attribute-negative
  - core.startup.attribute-positive
  - core.startup.attribute-reference
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.range(1, 0, 4)`, `.neutralSentiment()`.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_neutral with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_neutral').range(1, 0, 4).neutralSentiment()
})
```

## What it does

The attribute returns gray for both positive and negative changes.

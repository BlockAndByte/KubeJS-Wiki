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

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_negative with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_negative').range(1, 0, 4).negativeSentiment()
})
```

## What it does

The positive change style is red and the negative change style is blue.

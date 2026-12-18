---
title: Set positive attribute sentiment
topic_id: core.startup.attribute-positive
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-positive.example
section: Startup scripts
related:
  - core.startup.attribute-negative
  - core.startup.attribute-neutral
  - core.startup.attribute-reference
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_positive with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_positive').range(1, 0, 4).sentiment('positive')
})
```

## What it does

The positive change style is blue and the negative change style is red.

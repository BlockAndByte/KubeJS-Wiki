---
title: Attach an attribute by category
topic_id: core.startup.attribute-category
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-category.example
section: Startup scripts
related:
  - core.server.entity-speed-add
  - core.server.player-attribute
  - core.startup.attribute-monster
  - core.startup.attribute-boolean
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_category with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_category').range(1, 0, 4).attachToCategory('creature')
})
```

## What it does

The creature category included a chicken and a cow. A zombie did not receive the attribute.

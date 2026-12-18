---
title: Attach an attribute to monsters
topic_id: core.startup.attribute-monster
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.attribute-monster.example
section: Startup scripts
related:
  - core.server.player-attribute
  - core.startup.attribute-category
  - core.startup.attribute-boolean
  - core.startup.attribute-sync
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_monster with the settings below.
	// Value, minimum, maximum.
	event.create('kubejs:attribute_monster').range(1, 0, 4).attachToMonsters()
})
```

## What it does

A zombie had the new attribute. A chicken and a cow did not.

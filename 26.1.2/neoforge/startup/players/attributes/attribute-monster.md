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

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`.range(defaultValue, minimum, maximum)` sets the starting value first and the permitted bounds second.

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.range(1, 0, 4)`, `.attachToMonsters()`.

## Example

```javascript
// Target the attribute registry and use the callback to register entries.
StartupEvents.registry('attribute', event => {
	// Register kubejs:attribute_monster with the settings below.
	// Set the default value, then the minimum and maximum.
	event.create('kubejs:attribute_monster').range(1, 0, 4).attachToMonsters()
})
```

## What it does

A zombie had the new attribute. A chicken and a cow did not.

---
title: Limit damage to cactus damage
topic_id: core.startup.item-only
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-only.example
section: Startup scripts
related:
  - core.startup.item-glow
  - core.startup.item-durability
  - core.startup.item-single
  - core.startup.item-fire
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.onlyHurtBy(['minecraft:cactus'])`.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_only with the settings below.
	event.create('kubejs:item_only').onlyHurtBy(['minecraft:cactus'])
})
```

## What it does

The damage check accepts cactus damage and rejects fire damage.

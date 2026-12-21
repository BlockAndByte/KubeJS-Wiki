---
title: Disable combining items for repair
topic_id: core.startup.item-repair
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-repair.example
section: Startup scripts
related:
  - core.startup.item-rarity
  - core.startup.item-custom-name
  - core.startup.item-glow
  - core.startup.item-durability
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id)`

`id` — The registry name for the new entry.

Builder calls in order — `.maxDamage(80)`, `.disableRepair()`.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_repair with the settings below.
	event.create('kubejs:item_repair').maxDamage(80).disableRepair()
})
```

## What it does

The registered stack returns `false` from `isCombineRepairable()`. This checks combination repair only.

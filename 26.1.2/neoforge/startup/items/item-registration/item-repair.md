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

`event.create(id).maxDamage(durability).disableRepair()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_repair'` | Registry name for the new entry. |
| `durability` | `80` | Maximum damage the item can take before it breaks. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_repair with the settings below.
	event.create('kubejs:item_repair').maxDamage(80).disableRepair()
})
```

### Example with optional settings

Replace `event.create('kubejs:item_repair')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_repair').rarity('rare').fireResistant(true).glow(true)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.

## What it does

The registered stack returns `false` from `isCombineRepairable()`. This checks combination repair only.

---
title: Register a fire-resistant item
topic_id: core.startup.item-fire
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-fire.example
section: Startup scripts
related:
  - core.startup.item-single
  - core.startup.item-damage
  - core.startup.item-fire-option
  - core.startup.item-only
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).fireResistant()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_fire'` | Registry name for the new entry. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_fire with the settings below.
	event.create('kubejs:item_fire').fireResistant()
})
```

### Example with optional settings

Replace `event.create('kubejs:item_fire')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_fire').rarity('rare').glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The item’s damage resistance includes the `minecraft:is_fire` damage type tag.

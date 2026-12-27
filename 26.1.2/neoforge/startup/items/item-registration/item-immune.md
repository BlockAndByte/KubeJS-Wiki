---
title: Add cactus damage immunity
topic_id: core.startup.item-immune
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-immune.example
section: Startup scripts
related:
  - core.startup.add-item
  - core.startup.item-tooltip
  - core.startup.item-snow
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).immuneTo(immuneTo)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_immune'` | Registry name for the new entry. |
| `immuneTo` | `['minecraft:cactus']` | Damage type to which the item should be immune. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_immune with the settings below.
	event.create('kubejs:item_immune').immuneTo(['minecraft:cactus'])
})
```

### Example with optional settings

Replace `event.create('kubejs:item_immune')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_immune').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The damage check rejects cactus damage and accepts fire damage.

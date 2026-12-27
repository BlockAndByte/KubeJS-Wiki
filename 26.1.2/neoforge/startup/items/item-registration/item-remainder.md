---
title: Choose a crafting remainder
topic_id: core.startup.item-remainder
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-remainder.example
section: Startup scripts
related:
  - core.startup.item-piglin-check
  - core.startup.item-snow-check
  - core.startup.item-color
  - core.startup.item-jukebox
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).containerItem(itemId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_remainder'` | Registry name for the new entry. |
| `itemId` | `'minecraft:bucket'` | Item returned when the original is consumed. |

`.containerItem(itemId)` sets a fixed crafting remainder. The example uses the empty bucket item.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_remainder with the settings below.
	event.create('kubejs:item_remainder').containerItem('minecraft:bucket')
})
```

### Example with optional settings

Replace `event.create('kubejs:item_remainder')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_remainder').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The registered item reports one empty bucket as its crafting remainder.

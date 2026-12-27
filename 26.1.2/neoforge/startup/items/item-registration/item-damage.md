---
title: Reject cactus damage
topic_id: core.startup.item-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-damage.example
section: Startup scripts
related:
  - core.startup.item-single
  - core.startup.item-fire
  - core.startup.item-fire-option
  - core.startup.item-crafting
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).canBeHurtBy(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_damage'` | Registry name for the new entry. |
| `callback` | `(stack, source) => { … }` | Determines whether the supplied damage source can hurt the item. |

`.canBeHurtBy(callback)` passes the stack and damage source. Returning `false` rejects the source.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_damage with the settings below.
	event.create('kubejs:item_damage').canBeHurtBy((stack, source) => false)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_damage')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_damage').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The callback rejects both cactus and fire damage in the item’s damage check.

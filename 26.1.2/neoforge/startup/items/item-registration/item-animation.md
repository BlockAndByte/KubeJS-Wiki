---
title: Set the use animation
topic_id: core.startup.item-animation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-animation.example
section: Startup scripts
related:
  - core.startup.item-piglin
  - core.startup.tool-shears
  - core.startup.item-duration
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).useAnimation(useAnimation)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_animation'` | Registry name for the new entry. |
| `useAnimation` | `'drink'` | Animation shown while the item is in use. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_animation with the settings below.
	event.create('kubejs:item_animation').useAnimation('drink')
})
```

### Example with optional settings

Replace `event.create('kubejs:item_animation')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_animation').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The item reports `DRINK` as its use animation.

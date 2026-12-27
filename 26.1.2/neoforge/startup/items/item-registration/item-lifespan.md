---
title: Set dropped item lifespan
topic_id: core.startup.item-lifespan
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-lifespan.example
section: Startup scripts
related:
  - core.startup.item-component
  - core.startup.item-width
  - core.startup.item-gaze
  - core.startup.item-stack
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).getEntityLifespan(ticks)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_lifespan'` | Registry name for the new entry. |
| `ticks` | `900` | Lifetime of the dropped item in ticks. |

`.getEntityLifespan(ticks)` sets a fixed lifetime on the builder.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_lifespan with the settings below.
	event.create('kubejs:item_lifespan').getEntityLifespan(900)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_lifespan')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_lifespan').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The dropped item lifespan query returns 900 ticks.

---
title: Allow walking on powder snow
topic_id: core.startup.item-snow
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-snow.example
section: Startup scripts
related:
  - core.startup.item-tooltip
  - core.startup.item-immune
  - core.startup.item-snow-check
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).canWalkOnPowderedSnow(enabled)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_snow'` | Registry name for the new entry. |
| `enabled` | `true` | Controls whether the wearer can walk over powdered snow. |

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow with the settings below.
	event.create('kubejs:item_snow').canWalkOnPowderedSnow(true)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_snow')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_snow').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The powder snow check returns `true` for this stack.

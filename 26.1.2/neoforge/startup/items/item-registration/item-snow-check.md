---
title: Check the stack for powder snow
topic_id: core.startup.item-snow-check
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-snow-check.example
section: Startup scripts
related:
  - core.startup.item-gaze-check
  - core.startup.item-piglin-check
  - core.startup.item-remainder
  - core.startup.item-color
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).canWalkOnPowderedSnow(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_snow_check'` | Registry name for the new entry. |
| `callback` | `(stack, entity) => { … }` | Returns whether the wearer can walk on powdered snow. |

`.canWalkOnPowderedSnow(callback)` passes the stack and entity. The example requires exactly one item.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_snow_check with the settings below.
	event
		.create('kubejs:item_snow_check')
		.canWalkOnPowderedSnow((stack, entity) => stack.getCount() === 1)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_snow_check')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_snow_check').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The callback checks the stack count. A one-item stack passed the powder snow check.

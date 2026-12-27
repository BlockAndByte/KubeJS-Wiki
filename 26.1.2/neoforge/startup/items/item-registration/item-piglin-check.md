---
title: Check the stack for piglin neutrality
topic_id: core.startup.item-piglin-check
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-piglin-check.example
section: Startup scripts
related:
  - core.startup.item-action
  - core.startup.item-gaze-check
  - core.startup.item-snow-check
  - core.startup.item-remainder
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).makesPiglinsNeutral(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_piglin_check'` | Registry name for the new entry. |
| `callback` | `(stack, entity) => { … }` | Returns whether wearing the item keeps piglins neutral. |

`.makesPiglinsNeutral(callback)` passes the stack and entity. The example checks the stack count before returning a boolean.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_piglin_check with the settings below.
	event
		.create('kubejs:item_piglin_check')
		.makesPiglinsNeutral((stack, entity) => stack.getCount() === 1)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_piglin_check')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_piglin_check').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The callback checks the stack count. The piglin neutrality check accepted a one-item stack.

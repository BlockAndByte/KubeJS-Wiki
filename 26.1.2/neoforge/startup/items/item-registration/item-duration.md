---
title: Set the use duration
topic_id: core.startup.item-duration
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-duration.example
section: Startup scripts
related:
  - core.startup.tool-shears
  - core.startup.item-animation
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.create(id).useDuration(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:item_duration'` | Registry name for the new entry. |
| `callback` | `(stack, user) => { … }` | Returns how long the item can be used. |

`.useDuration(callback)` passes the stack and user. Return the duration in ticks.

## Example

```javascript
// Target the item registry and use the callback to register entries.
StartupEvents.registry('item', event => {
	// Register kubejs:item_duration with the settings below.
	event.create('kubejs:item_duration').useDuration((stack, user) => 45)
})
```

### Example with optional settings

Replace `event.create('kubejs:item_duration')` with the following expression. Keep the rest of the chain in place.

`event.create('kubejs:item_duration').rarity('rare').fireResistant(true).glow(true).maxStackSize(8)`

- `.rarity('rare')` Uses the rare item name color.
- `.fireResistant(true)` Protects the dropped item from fire.
- `.glow(true)` Adds an enchantment glint.
- `.maxStackSize(8)` Limits a stack to eight items.

## What it does

The duration callback returns 45 ticks.

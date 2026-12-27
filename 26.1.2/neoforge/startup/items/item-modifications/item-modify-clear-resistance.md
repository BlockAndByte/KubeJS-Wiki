---
title: Clear damage resistance
topic_id: core.startup.item-modify-clear-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-clear-resistance.example
section: Startup scripts
related:
  - core.startup.item-modify-durability
  - core.startup.item-modify-stack
  - core.startup.item-modify-repair
  - core.startup.item-modify-hidden
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.clearDamageResistance()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:netherite_scrap and apply the changes in the callback.
	event.modify('minecraft:netherite_scrap', item => {
		item.clearDamageResistance()
	})
})
```

To combine settings for `minecraft:netherite_scrap`, add these lines at the start of the `item => { … }` callback.

- `item.maxStackSize = 8`
- `item.rarity = 'rare'`

## What it does

The damage resistance component is absent from a new netherite scrap stack.

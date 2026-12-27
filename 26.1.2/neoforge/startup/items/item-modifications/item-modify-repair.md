---
title: Disable repair by combining
topic_id: core.startup.item-modify-repair
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-repair.example
section: Startup scripts
related:
  - core.startup.item-modify-stack
  - core.startup.item-modify-clear-resistance
  - core.startup.item-modify-hidden
  - core.startup.item-modify-hide
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`ItemEvents.modification(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ItemEvents.modification` fires. |

`item.disableRepair()`

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:iron_shovel and apply the changes in the callback.
	event.modify('minecraft:iron_shovel', item => {
		item.disableRepair()
	})
})
```

To combine settings for `minecraft:iron_shovel`, add these lines at the start of the `item => { … }` callback.

- `item.maxDamage = 505`
- `item.repairCost = 5`

## What it does

The iron shovel reports `false` for combination repair.

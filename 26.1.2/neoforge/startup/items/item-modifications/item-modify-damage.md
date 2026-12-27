---
title: Set initial damage
topic_id: core.startup.item-modify-damage
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-damage.example
section: Startup scripts
related:
  - core.startup.item-modify-tool
  - core.startup.item-modify-food-object
  - core.startup.item-modify-entity
  - core.startup.item-modify-potion-id
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wooden_hoe'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.damage` to `6` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:wooden_hoe and apply the changes in the callback.
	event.modify('minecraft:wooden_hoe', item => {
		item.damage = 6
	})
})
```

To combine settings for `minecraft:wooden_hoe`, add these lines at the start of the `item => { … }` callback.

- `item.maxDamage = 505`
- `item.repairCost = 5`

## What it does

New wooden hoes start with six points of damage.

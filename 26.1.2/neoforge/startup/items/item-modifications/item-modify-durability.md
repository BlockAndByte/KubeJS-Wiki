---
title: Change the durability limit
topic_id: core.startup.item-modify-durability
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-durability.example
section: Startup scripts
related:
  - core.startup.item-modify-food
  - core.startup.item-modify-remainder
  - core.startup.item-modify-stack
  - core.startup.item-modify-clear-resistance
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:golden_hoe'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.maxDamage` to `505` inside the modification callback to change the default for new stacks.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:golden_hoe and apply the changes in the callback.
	event.modify('minecraft:golden_hoe', item => {
		item.maxDamage = 505
	})
})
```

To combine settings for `minecraft:golden_hoe`, add this line at the start of the `item => { … }` callback.

- `item.repairCost = 5`

## What it does

A golden hoe reports 505 maximum damage.

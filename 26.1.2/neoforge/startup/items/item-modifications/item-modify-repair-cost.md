---
title: Set a default repair cost
topic_id: core.startup.item-modify-repair-cost
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-repair-cost.example
section: Startup scripts
related:
  - core.startup.item-modify-seed
  - core.startup.item-modify-map-color
  - core.startup.item-modify-instrument
  - core.startup.item-modify-note
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:golden_pickaxe'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Set `item.repairCost` to the initial repair cost value. This check reads the component without using an anvil.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:golden_pickaxe and apply the changes in the callback.
	event.modify('minecraft:golden_pickaxe', item => {
		item.repairCost = 5
	})
})
```

To combine settings for `minecraft:golden_pickaxe`, add this line at the start of the `item => { … }` callback.

- `item.maxDamage = 505`

## What it does

A golden pickaxe starts with a repair cost value of 5.

---
title: Set default tool properties
topic_id: core.startup.item-modify-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-tool.example
section: Startup scripts
related:
  - core.startup.item-modify-model
  - core.startup.item-modify-potion-contents
  - core.startup.item-modify-food-object
  - core.startup.item-modify-damage
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

## Syntax

`event.modify(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:wooden_shovel'` | Selects the entries to modify. |
| `callback` | `item => { … }` | Receives the selected entry so its properties can be changed. |

Assign `item.tool` a list of mining rules and fallback settings. The empty rule list leaves the default mining speed in effect.

## Example

```javascript
// Change item defaults during startup.
ItemEvents.modification(event => {
	// Select minecraft:wooden_shovel and apply the changes in the callback.
	event.modify('minecraft:wooden_shovel', item => {
		item.tool = {
			rules: [],
			defaultMiningSpeed: 2.5,
			damagePerBlock: 1,
			canDestroyBlocksInCreative: true
		}
	})
})
```

To combine settings for `minecraft:wooden_shovel`, add these lines at the start of the `item => { … }` callback.

- `item.maxDamage = 505`
- `item.repairCost = 5`

## What it does

The wooden shovel has a default mining speed of 2.5 with an empty list of special rules.

---
title: "Add a reward only when missing"
topic_id: addon.lootjs.add-a-reward-only-when-missing
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.add-a-reward-only-when-missing.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_add-a-reward-only-when-missing.js`. Restart Minecraft.

## Syntax

`event.addTableModifier(table).customAction(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `table` | `'minecraft:chests/simple_dungeon'` | Loot table that receives the modifier. |
| `callback` | `(context, bucket) => { … }` | Performs the custom action when its conditions are met. |

`bucket.hasItem(filter)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `hoe` | Limits which entries the call affects. |

`bucket.addItem(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`customAction(callback)` receives the loot context and a bucket of generated stacks. `hasItem(filter)` checks the current drops before `addItem(stack)` appends a reward.

## Example

```javascript
// Add a reward after a dungeon chest rolls its loot.
LootJS.modifiers(event => {
	// Select the simple dungeon table and inspect its generated items.
	event.addTableModifier('minecraft:chests/simple_dungeon').customAction((context, bucket) => {
		// Match a diamond hoe without requiring matching components.
		const hoe = ItemFilter.item('minecraft:diamond_hoe', false)
		if (!bucket.hasItem(hoe)) bucket.addItem(Item.of('minecraft:diamond_hoe'))
	})
})
```

## What it does

A roll of the simple dungeon chest table contained one diamond hoe. The condition checks for an existing hoe before adding one.

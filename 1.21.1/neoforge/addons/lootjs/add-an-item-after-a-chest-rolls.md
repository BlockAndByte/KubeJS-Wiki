---
title: "Add an item after a chest rolls"
topic_id: addon.lootjs.add-an-item-after-a-chest-rolls
kind: guide
addon_id: lootjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.lootjs.add-an-item-after-a-chest-rolls.example1
---

Requires [LootJS 1.21.1-3.7.0+neoforge](overview.md).

Save this in `kubejs/server_scripts/lootjs_add-an-item-after-a-chest-rolls.js`. Restart Minecraft.

## Syntax

`dungeon.onDrop(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `(context, bucket) => { … }` | Handles the item being dropped. |

`bucket.addItem(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:diamond_hoe')` | Item stack to use. |

`table.onDrop(callback)` passes the loot context and generated bucket to the callback. `addItem(stack)` adds a stack to that roll.

## Example

```javascript
// Add a hoe after the dungeon chest table rolls.
LootJS.lootTables(event => {
	// Select the vanilla dungeon chest table.
	const dungeon = event.getLootTable('minecraft:chests/simple_dungeon')
	// Receive the loot context and the generated items.
	dungeon.onDrop((context, bucket) => {
		bucket.addItem(Item.of('minecraft:diamond_hoe'))
	})
})
```

## What it does

The dungeon chest gave a diamond hoe. A separate callback on a table list added a shovel to the mineshaft chest. The bonus chest gave neither item.

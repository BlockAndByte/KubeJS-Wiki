---
title: "Give a loot table a different ID"
topic_id: core.server.loot-custom-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-custom-id.example1
---

Save this in `kubejs/server_scripts/loot-custom-id.js`. Start the server.

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

`move(move)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `move` | `'chest'` | Loot table category used by the example helper. |

`event.addChest('kubejs:old_chest', move('chest'))` Create a chest table and override its path with moved_chest.

## Example

```javascript
// Make a callback that chooses the new path.
function move(name){
	return table=>{
		// Use the new path within the selected loot directory.
		table.customId=Utils.id('kubejs:moved_'+name)
		// Put one diamond hoe in the pool.
		table.addPool(pool=>pool.addItem('minecraft:diamond_hoe'))
	}
}
// Create a chest table and override its path with moved_chest.
ServerEvents.chestLootTables(event=>event.addChest('kubejs:old_chest',move('chest')))
```

## What it does

Set table.customId inside the loot builder callback. The new ID replaces the original path. Generic tables used the path directly. Chest, fishing and gift tables kept their chests/, gameplay/fishing/ and gameplay/hero_of_the_village/ prefixes. Only the new IDs produced the diamond hoe.

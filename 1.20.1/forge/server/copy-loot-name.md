---
title: "Copy a name to a loot drop"
topic_id: core.server.copy-loot-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.copy-loot-name.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/copy-loot-name.js`

## Syntax

`event.addChest(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fruit_box'` | Chest loot table to define. |
| `callback` | `table => { … }` | Configures the contents of the chest loot table. |

`event.addChest(id, callback)` defines the chest table. Supply the `#kubejs:fruit` item tag for the tag pools and roll with a named entity to check the two naming functions.

## Example

```javascript
// Copy a name to a loot drop.
ServerEvents.chestLootTables(event => {
	// Copy a name to a loot drop.
	event.addChest('kubejs:fruit_box', table => {
		// Copy a name to a loot drop.
		table.addPool(pool => pool.addTag('kubejs:fruit', true))
		// Copy a name to a loot drop.
		table.addPool(pool => pool.addTag('kubejs:fruit', false))
		table.addPool(pool => pool.addItem('minecraft:paper').copyName('this'))
		// Copy a name to a loot drop.
		table.addPool(pool => pool.addItem('minecraft:stick').name('Twigs', 'this'))
	})
})
```

## What it does

With a pig named Truffles as the loot context entity, `entry.copyName('this')` gave the dropped paper the name Truffles. Applying this function to a table, a pool or a conditional function copied the name Harvest onto paper. The name remained when Looting raised the stack to four.

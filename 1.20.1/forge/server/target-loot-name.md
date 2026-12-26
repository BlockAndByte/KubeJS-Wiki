---
title: "Name loot with an entity target"
topic_id: core.server.target-loot-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.target-loot-name.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/target-loot-name.js`

## Syntax

`event.addChest(id, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:fruit_box'` | Chest loot table to define. |
| `callback` | `table => { … }` | Configures the contents of the chest loot table. |

`event.addChest(id, callback)` defines the chest table. Supply the `#kubejs:fruit` item tag for the tag pools and roll with a named entity to check the two naming functions.

## Example

```javascript
// Name loot with an entity target.
ServerEvents.chestLootTables(event => {
	// Name loot with an entity target.
	event.addChest('kubejs:fruit_box', table => {
		// Name loot with an entity target.
		table.addPool(pool => pool.addTag('kubejs:fruit', true))
		// Name loot with an entity target.
		table.addPool(pool => pool.addTag('kubejs:fruit', false))
		table.addPool(pool => pool.addItem('minecraft:paper').copyName('this'))
		// Name loot with an entity target.
		table.addPool(pool => pool.addItem('minecraft:stick').name('Twigs', 'this'))
	})
})
```

## What it does

The call `entry.name('Twigs', 'this')` supplied a fixed name and selected the current entity as the context. The stick was named Twigs. With `this` as the second argument, the table, pool and conditional function each applied the supplied name to a rolled stick.

---
title: "Choose one or all items from a loot tag"
topic_id: core.server.tag-loot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.tag-loot.example1
---

Save this in `kubejs/server_scripts/tag-loot.js`. Start the server.

## Syntax

`ServerEvents.tags(registry, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `registry` | `'item'` | Selects the registry to work with. |
| `callback` | `event => { … }` | Runs when tags for this registry are loaded. |

`pool.addTag(tag, expand)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `tag` | `'kubejs:pair'` | Item tag to draw from, without the leading hash. |
| `expand` | `true` | True makes the members separate choices so one is drawn. False gives all members together. |

`pool.addTag('kubejs:pair', true)` Pass the tag ID and true to select one member.

## Example

```javascript
// Register item tags.
ServerEvents.tags('item',event=>{
	// Give the tag ID and the two items to include.
	event.add('kubejs:pair',['minecraft:apple','minecraft:carrot'])
})
// Define chest loot tables.
ServerEvents.chestLootTables(event=>{
	// Provide a table ID and its builder callback.
	event.addChest('kubejs:pick_one',table=>{
		// Pass the tag ID and true to select one member.
		table.addPool(pool=>pool.addTag('kubejs:pair',true))
	})
	// Provide a second ID and its builder callback.
	event.addChest('kubejs:take_both',table=>{
		// Pass the same tag ID and false to drop all members.
		table.addPool(pool=>pool.addTag('kubejs:pair',false))
	})
})
```

## What it does

The first chest table drops one member of the tag. The second drops both the apple and carrot. Supply the tag ID without a leading hash.

---
title: "Require an exact scoreboard value"
topic_id: core.server.loot-score
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-score.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/loot-score.js`

## Syntax

`ServerEvents.chestLootTables(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.chestLootTables` fires. |

## Example

```javascript
// Require an exact scoreboard value.
ServerEvents.chestLootTables(event => {
	// Require an exact scoreboard value.
	event.addChest('kubejs:target', table => {
		table.addPool(pool =>
			pool
				.addItem('minecraft:apple')
				// Require an exact scoreboard value.
				.entityProperties('this', { type: 'minecraft:pig' })
		)
		table.addPool(pool =>
			// Require an exact scoreboard value.
			pool.addItem('minecraft:carrot').entityScores('this', { harvest: 3 })
		)
		table.addPool(pool => pool.addItem('minecraft:stick').survivesExplosion())
	})
})
```

## What it does

The carrot entry used `entityScores('this', {harvest:3})`. It appeared for the pig with score three. It was absent before the pig had a score and for a cow with score four. At both the table and pool levels, a score of `3` serialized with `min` and `max` both set to `3`. This checks the generated condition before the table loads.

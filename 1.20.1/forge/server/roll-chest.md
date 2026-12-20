---
title: "Roll a chest table from a script"
topic_id: core.server.roll-chest
kind: guide
folders:
  - server_scripts
examples:
  - core.server.roll-chest.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/roll-chest.js`

```javascript
// Roll a chest table from a script.
ServerEvents.loaded(event => {
	const pig = event.server.overworld().createEntity('minecraft:pig')
	function report(key, list) {
		var tally = {}
		list.forEach(stack => (tally[stack.id] = (tally[stack.id] || 0) + stack.count))
		console.info(
			'' +
				key +
				' ' +
				tally['minecraft:carrot'] +
				'/' +
				tally['minecraft:apple'] +
				'/' +
				(tally['minecraft:potato'] || 0)
		)
	}
	// Roll a chest table from a script.
	report('direct', Utils.rollChestLoot('kubejs:chests/produce'))
	// Roll a chest table from a script.
	report('nested', Utils.rollChestLoot('kubejs:chests/nested', pig))
})
```

## What it does

Use `Utils.rollChestLoot('kubejs:chests/produce')` to get the resulting stacks. The overload that takes an entity as its second argument also returned six carrots and three apples when rolling a table that referenced the first one. An empty entry and a zero-chance pool contributed no items.

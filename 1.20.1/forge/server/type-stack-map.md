---
title: "Find stacks by item ID"
topic_id: core.server.type-stack-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.type-stack-map.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/type-stack-map.js`

## Syntax

`Item.getTypeToStackMap().get(id)` looks up stacks by resource identifier. Check the returned collection before reading it.

## Example

```javascript
// Find stacks by item ID.
ServerEvents.loaded(event => {
	// Build a stack from the item and the requested count.
	const s = Item.of('minecraft:stick', 4)
	// Serialize the four sticks.
	const json = s.toJson()
	// Load the stack conversion helpers.
	const Stack = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	// Rebuild the recipe result.
	const parsed = Stack.resultFromRecipeJson(json)
	// Format the original stack.
	const text = Stack.toItemString(s)
	// Look up the stick entries.
	const found = Item.getTypeToStackMap().get(Utils.id('minecraft:stick'))
	// Load the statistic helpers.
	const stats = Java.loadClass('dev.latvian.mods.kubejs.player.PlayerStatsJS')
	// Resolve the jump statistic.
	const jump = stats.statOf(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	// Pass the resolved statistic through again.
	const other = stats.statOf(jump)
	console.info('json ' + [parsed.id, parsed.count, text].join('/'))
	console.info('lookup ' + [found != null, found.size() > 0].join('/'))
	console.info(
		'stat ' +
			[jump === other, stats.statOf(jump) === jump, stats.statOf(null) == null].join(
				'/'
			)
	)
})
```

## What it does

The collection from `Item.getTypeToStackMap().get(Utils.id('minecraft:stick'))` contained at least one stack.

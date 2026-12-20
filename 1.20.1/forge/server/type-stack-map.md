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

```javascript
// Find stacks by item ID.
ServerEvents.loaded(event => {
	// Build a stack from the item and the requested count.
	const s = Item.of('minecraft:stick', 4)
	const json = s.toJson()
	const Stack = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	const parsed = Stack.resultFromRecipeJson(json)
	const text = Stack.toItemString(s)
	const found = Item.getTypeToStackMap().get(Utils.id('minecraft:stick'))
	const stats = Java.loadClass('dev.latvian.mods.kubejs.player.PlayerStatsJS')
	const jump = stats.statOf(Java.loadClass('net.minecraft.stats.Stats').JUMP)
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

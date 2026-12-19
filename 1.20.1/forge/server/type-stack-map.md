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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/type-stack-map.js`

```javascript
// Find stacks by item ID.
ServerEvents.loaded(event => {
	// Pass the item and count or data.
	const s = Item.of('minecraft:stick', 4)
	const json = s.toJson()
	const Stack = Java.loadClass('dev.latvian.mods.kubejs.item.ItemStackJS')
	const parsed = Stack.resultFromRecipeJson(json)
	const text = Stack.toItemString(s)
	const found = Item.getTypeToStackMap().get(Utils.id('minecraft:stick'))
	const stats = Java.loadClass('dev.latvian.mods.kubejs.player.PlayerStatsJS')
	const jump = stats.statOf(Java.loadClass('net.minecraft.stats.Stats').JUMP)
	const other = stats.statOf(jump)
	console.info('CORE1201 json ' + [parsed.id, parsed.count, text].join('/') + ' END')
	console.info('CORE1201 lookup ' + [found != null, found.size() > 0].join('/') + ' END')
	console.info(
		'CORE1201 stat ' +
			[jump === other, stats.statOf(jump) === jump, stats.statOf(null) == null].join(
				'/'
			) +
			' END'
	)
})
```

## What it does

The collection from `Item.getTypeToStackMap().get(Utils.id('minecraft:stick'))` contained at least one stack.

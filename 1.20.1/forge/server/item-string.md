---
title: "Format a stack as script text"
topic_id: core.server.item-string
kind: guide
folders:
  - server_scripts
examples:
  - core.server.item-string.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/item-string.js`

```javascript
// Format a stack as script text.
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

Using the Java ItemStackJS helper to read the JSON for four sticks and format the resulting stack produced `'4x minecraft:stick'`. The count remained four.

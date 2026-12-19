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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/item-string.js`

```javascript
// Format a stack as script text.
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

Using the Java ItemStackJS helper to read the JSON for four sticks and format the resulting stack produced `'4x minecraft:stick'`. The count remained four.

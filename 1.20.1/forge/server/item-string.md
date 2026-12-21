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

## Syntax

`Stack.toItemString(stack)` formats the stack. The example also reads it back from recipe JSON.

## Example

```javascript
// Format a stack as script text.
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

Using the Java ItemStackJS helper to read the JSON for four sticks and format the resulting stack produced `'4x minecraft:stick'`. The count remained four.

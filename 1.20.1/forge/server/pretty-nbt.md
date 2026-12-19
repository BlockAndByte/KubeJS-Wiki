---
title: "Format NBT as text"
topic_id: core.server.pretty-nbt
kind: guide
folders:
  - server_scripts
examples:
  - core.server.pretty-nbt.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/pretty-nbt.js`

```javascript
// Format NBT as text.
ServerEvents.loaded(event => {
	const a = Text.literal('One')
	const b = Text.literal('Two')
	var ambiguous = false
	try {
		// Format NBT as text.
		Text.join(Text.literal(' + '), [a, b])
	} catch (e) {
		ambiguous = String(e).includes('ambiguous')
	}
	// Pass the item and NBT.
	const nbt = Item.of('minecraft:stick', { rank: 3 }).nbt
	console.info('CORE1201 ambiguity ' + ambiguous + ' END')
	console.info(
		'CORE1201 formatted ' +
			String(Text.prettyPrintNbt(nbt).string).includes('rank') +
			' END'
	)
})
```

## What it does

Use `Text.prettyPrintNbt(stack.nbt)` on a stack with NBT. The resulting text component included the original field name.

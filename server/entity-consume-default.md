---
layout: wiki
title: "Check an apple\u2019s stack and effect count"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the entity used by this example.
	const mob = event.server.overworld().getBlock(0, 0, 0).createEntity('minecraft:chicken')
	// Create the item stack used below.
	const stack = Item.of('minecraft:apple')
	console.info(
		'entity-consume-default ' +
			(stack.finishUsingItem(event.server.overworld(), mob).isEmpty() +
				' / ' +
				mob.getActiveEffects().size())
	)
})
```

## What it does

Finishing one apple on an unspawned chicken leaves an empty stack and zero active effects. The log shows `true / 0`.

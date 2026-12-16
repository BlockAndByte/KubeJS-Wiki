---
layout: wiki
title: "Check the old fire resistance switch"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. Changes apply only to the temporary stack.

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:stick', {
		'minecraft:damage_resistant': { types: '#minecraft:is_fire' }
	})
	// Look up minecraft:damage_resistant in stack.
	const before = stack.get('minecraft:damage_resistant') != null
	stack.setFireResistant(false)
	console.info(
		'Check the old fire resistance switch = ' +
			(before + ' / ' + (stack.get('minecraft:damage_resistant') == null))
	)
})
```

## What it does

The log shows `true / false`. Resistance was present at the start, and the final check for its absence failed. The deprecated boolean setter left the component in place.

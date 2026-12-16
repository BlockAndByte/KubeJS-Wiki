---
layout: wiki
title: "Read tags by block"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byblock ' +
			Tags.byBlock(Block.getBlock('minecraft:oak_log')).anyMatch(
				key => String(key.location()) === 'minecraft:logs'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:logs`. The example found the tag and logged `true`.

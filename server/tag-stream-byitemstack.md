---
layout: wiki
title: "Read tags by item stack"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byitemstack ' +
			Tags.byItemStack(Item.of('minecraft:oak_planks')).anyMatch(
				key => String(key.location()) === 'minecraft:planks'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:planks`. The example found the tag and logged `true`.

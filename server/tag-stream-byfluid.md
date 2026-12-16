---
layout: wiki
title: "Read tags by fluid"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byfluid ' +
			Tags.byFluid(Fluid.of('minecraft:water').getFluid()).anyMatch(
				key => String(key.location()) === 'minecraft:water'
			)
	)
})
```

## What it does

Searches the tag stream for `minecraft:water`. The example found the tag and logged `true`.

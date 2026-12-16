---
layout: wiki
title: "Read tags by entity type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info(
		'tag-stream-byentitytype ' +
			Tags.byEntityType(
				Java.loadClass('net.minecraft.world.entity.EntityType').ZOMBIE
			).anyMatch(key => String(key.location()) === 'minecraft:undead')
	)
})
```

## What it does

Searches the tag stream for `minecraft:undead`. The example found the tag and logged `true`.

---
layout: wiki
title: "Create a biome tag key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-biome ' + Tags.biome('minecraft:is_overworld').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:is_overworld`. This checks the key independently of tag membership.

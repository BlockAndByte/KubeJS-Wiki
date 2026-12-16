---
layout: wiki
title: "Create a mob type tag key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the Tags Java class.
	const Tags = Java.loadClass('dev.latvian.mods.kubejs.util.Tags')
	console.info('tag-key-entitytype ' + Tags.entityType('minecraft:undead').location())
})
```

## What it does

Creates a tag key and reads its location. The log shows `minecraft:undead`. This checks the key independently of tag membership.

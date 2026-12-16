---
layout: wiki
title: "Add blocks to a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Apply these tag changes when tags load or reload.
ServerEvents.tags('block', event => {
	// Add the entries configured below.
	event.add('kubejs:audit_building_blocks', ['minecraft:stone', 'minecraft:bricks'])
})
```

## What it does

Adds stone and bricks to kubejs:audit_building_blocks. Dirt remains outside the tag.

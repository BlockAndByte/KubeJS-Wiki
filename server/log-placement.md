---
layout: wiki
title: "Log block placement"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.placed with the callback below.
BlockEvents.placed('minecraft:cobblestone', event => {
	console.info(
		'placed ' +
			event.block.id +
			' placed by ' +
			event.entity.name.string +
			' in ' +
			event.level.dimension
	)
})
```

## What it does

Prints the placed cobblestone, the player’s name and the dimension. Read `dimension` as a property.

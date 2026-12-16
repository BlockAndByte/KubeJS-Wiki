---
layout: wiki
title: "Check the loaded level’s registry stream"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
// Run this example after the server loads.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info(
		'Check the loaded levels registry stream = ' +
			(event.getRegistries().registries().count() > 0)
	)
})
```

## What it does

The registry stream has at least one entry when the Overworld loads.

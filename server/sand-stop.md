---
layout: wiki
title: "Detect sand landing"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.stoppedFalling with the callback below.
BlockEvents.stoppedFalling('minecraft:sand', event => {
	console.info(
		'stoppedFalling ' +
			event.block.id +
			' landed at speed ' +
			event.fallSpeed +
			' replacing ' +
			event.replacedBlock.id +
			' entity=' +
			event.getEntity().type
	)
})
```

## What it does

Logs the landing block, speed, replaced block and falling entity type. The test sand landed in air above a solid block.

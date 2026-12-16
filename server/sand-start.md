---
layout: wiki
title: "Detect sand starting to fall"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle BlockEvents.startedFalling with the callback below.
BlockEvents.startedFalling('minecraft:sand', event => {
	console.info(
		'startedFalling ' + event.getBlock().id + ' started falling as ' + event.getEntity().type
	)
})
```

## What it does

Logs the sand block and the `minecraft:falling_block` entity created when it begins to fall.

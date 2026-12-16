---
layout: wiki
title: "Get the server from a level event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
// Run this example after the server loads.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info('Get the server from a level event = ' + (event.getServer() != null))
})
```

## What it does

The loaded level exposes a server reference in this callback.

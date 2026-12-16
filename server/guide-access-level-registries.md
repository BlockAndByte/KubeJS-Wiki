---
layout: wiki
title: "Get registry access from a level event"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Read the server log when the Overworld loads. A world can load more than once.

```javascript
// Run this example after the server loads.
LevelEvents.loaded('minecraft:overworld', event => {
	console.info('Get registry access from a level event = ' + (event.getRegistries() != null))
})
```

## What it does

The event supplies a non-null registry access object for the Overworld.

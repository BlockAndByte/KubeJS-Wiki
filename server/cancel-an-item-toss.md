---
layout: wiki
title: "Cancel an item toss"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ItemEvents.dropped with the callback below.
ItemEvents.dropped('minecraft:stick', event => {
	// Cancel this event.
	event.cancel()
})
```

## What it does

Stops a tossed stick from spawning on the ground. Minecraft removes the stick from the selected slot before it calls the event, so the canceled toss still consumes the stick. A tossed feather spawns normally.

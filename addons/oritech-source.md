---
layout: wiki
title: "Set a source quality"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Choose one block to use as a source for Oritech.

```javascript
// Edit the source data when server resources load.
OritechEvents.schrodingersSourceModification(event => {
	// Assign a quality of 0.75 to dirt.
	event.add('minecraft:dirt', 0.75)
})
```

## What it does

Dirt reports a source quality of 0.75. The existing redstone block entry keeps its original quality of 0.2.

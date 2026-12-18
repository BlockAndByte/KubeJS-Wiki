---
layout: wiki
title: "Remove a source block"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Remove one entry while keeping the rest of the source data.

```javascript
// Edit the source data when server resources load.
OritechEvents.schrodingersSourceModification(event => {
	// Remove TNT from the source map.
	event.remove('minecraft:tnt')
})
```

## What it does

TNT loses its source entry. The dragon egg keeps its original quality of 3.

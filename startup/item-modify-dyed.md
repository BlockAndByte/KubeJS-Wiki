---
layout: wiki
title: "Set a default leather dye"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:leather_leggings', item => {
		item.setDyedColor(0x12ab34)
	})
})
```

## What it does

New leather leggings store dye color `#12AB34`.

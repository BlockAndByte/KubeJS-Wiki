---
layout: wiki
title: "Change block hardness"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:green_glazed_terracotta', block => {
		block.setDestroySpeed(4)
	})
})
```

## What it does

Green glazed terracotta reports a destroy speed of 4.

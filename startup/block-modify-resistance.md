---
layout: wiki
title: "Change blast resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:red_glazed_terracotta', block => {
		block.setExplosionResistance(18)
	})
})
```

## What it does

Red glazed terracotta reports blast resistance 18.

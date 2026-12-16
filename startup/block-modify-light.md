---
layout: wiki
title: "Change a block light level"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:gray_glazed_terracotta', block => {
		block.setLightEmission(11)
	})
})
```

## What it does

The default gray glazed terracotta state emits light level 11.

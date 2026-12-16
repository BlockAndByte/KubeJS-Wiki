---
layout: wiki
title: "Add damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:raw_gold', item => {
		item.addDamageResistance('#minecraft:is_fire')
	})
})
```

## What it does

The resulting damage resistance on raw gold includes the `minecraft:is_fire` tag.

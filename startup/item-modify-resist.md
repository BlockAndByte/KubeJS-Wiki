---
layout: wiki
title: "Set damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:raw_iron', item => {
		item.setDamageResistance('#minecraft:is_fire')
	})
})
```

## What it does

Raw iron has a damage resistance component referencing `minecraft:is_fire`.

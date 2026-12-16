---
layout: wiki
title: "Change block properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:dirt', block => {
		block.destroySpeed = 2
		block.explosionResistance = 3
	})
})
```

## What it does

Sets dirt destruction speed to 2 and explosion resistance to 3.

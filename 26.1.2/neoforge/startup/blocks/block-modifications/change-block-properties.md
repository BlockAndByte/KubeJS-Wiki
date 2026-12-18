---
title: Change block properties
topic_id: core.startup.change-block-properties
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.change-block-properties.example
section: Startup scripts
related:
  - core.startup.block-modify-resistance
  - core.startup.block-modify-hardness
  - core.startup.block-modify-sound
  - core.startup.block-modify-friction
---

**Folder** [`kubejs/startup_scripts/`](../../index.md)

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:dirt and apply the changes in the callback.
	event.modify('minecraft:dirt', block => {
		block.destroySpeed = 2
		block.explosionResistance = 3
	})
})
```

## What it does

Sets dirt destruction speed to 2 and explosion resistance to 3.

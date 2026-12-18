---
title: Change a block jump factor
topic_id: core.startup.block-modify-jump
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-jump.example
section: Startup scripts
related:
  - core.startup.block-modify-light
  - core.startup.block-modify-speed
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:pink_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:pink_glazed_terracotta', block => {
		block.jumpFactor = 1.5
	})
})
```

## What it does

Pink glazed terracotta reports a jump factor of 1.5.

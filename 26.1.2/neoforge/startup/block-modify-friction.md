---
title: Change friction
topic_id: core.startup.block-modify-friction
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-friction.example
section: Startup scripts
related:
  - core.startup.change-block-properties
  - core.startup.block-modify-sound
  - core.startup.block-modify-tool
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:white_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:white_glazed_terracotta', block => {
		block.friction = 0.875
	})
})
```

## What it does

White glazed terracotta has a friction value of 0.875.

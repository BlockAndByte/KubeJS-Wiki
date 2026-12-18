---
title: Change a block light level
topic_id: core.startup.block-modify-light
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-light.example
section: Startup scripts
related:
  - core.startup.block-modify-jump
  - core.startup.block-modify-speed
  - core.startup.block-modify-name
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:gray_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:gray_glazed_terracotta', block => {
		block.lightEmission = 11
	})
})
```

## What it does

The default gray glazed terracotta state emits light level 11.

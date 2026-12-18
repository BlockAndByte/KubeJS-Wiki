---
title: Change the correct tool requirement
topic_id: core.startup.block-modify-tool
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-modify-tool.example
section: Startup scripts
related:
  - core.startup.block-modify-sound
  - core.startup.block-modify-friction
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:brown_glazed_terracotta and apply the changes in the callback.
	event.modify('minecraft:brown_glazed_terracotta', block => {
		block.requiresTool = false
	})
})
```

## What it does

The correct-tool requirement on brown glazed terracotta is `false` after startup.

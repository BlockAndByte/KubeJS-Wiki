---
title: "Change a block\u2019s translation key"
topic_id: core.startup.block-name-key
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-name-key.example1
---

Save this in `kubejs/startup_scripts/block-name-key.js`. Restart the server.

```javascript
// Change an existing block during startup.
BlockEvents.modification(event => {
	// Select stone and supply the property changes.
	event.modify('minecraft:stone', block => {
		// Use the translation key for granite.
		block.nameKey = 'block.minecraft.granite'
	})
})
```

## What it does

The stone block reported the granite translation key. The selected block was still stone.

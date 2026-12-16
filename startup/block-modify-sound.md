---
layout: wiki
title: "Change block sounds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
BlockEvents.modification(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:black_glazed_terracotta', block => {
		block.setSoundType('wood')
	})
})
```

## What it does

Black glazed terracotta returns `minecraft:block.wood.break` for its break sound.

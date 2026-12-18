---
title: Set a note block sound
topic_id: core.startup.item-modify-note
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.item-modify-note.example
section: Startup scripts
related:
  - core.startup.item-modify-repair-cost
  - core.startup.item-modify-instrument
  - core.startup.item-modify-block-data
  - core.startup.item-modify-styled-lore
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Modify the registered content configured below.
ItemEvents.modification(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:zombie_head and apply the changes in the callback.
	event.modify('minecraft:zombie_head', item => {
		item.noteBlockSound = 'minecraft:block.note_block.bell'
	})
})
```

## What it does

The zombie head’s note block sound is `minecraft:block.note_block.bell`.

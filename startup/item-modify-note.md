---
layout: wiki
title: "Set a note block sound"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:zombie_head', item => {
    item.setNoteBlockSound('minecraft:block.note_block.bell')
  })
})
```

## What it does

The zombie head’s note block sound is `minecraft:block.note_block.bell`.

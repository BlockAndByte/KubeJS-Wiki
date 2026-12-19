---
title: "Make a block drop itself"
topic_id: core.server.loot-drop-self
kind: guide
folders:
  - server_scripts
examples:
  - core.server.loot-drop-self.example1
---

Save this in `kubejs/server_scripts/loot-drop-self.js`. Start the server.

```javascript
// Handle block loot tables.
ServerEvents.blockLootTables(event=>{
	// Make glass drop its own item.
	event.addSimpleBlock('minecraft:glass')
})
```

## What it does

Glass returned one glass item when its loot table was rolled.

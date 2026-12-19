---
title: "Increase drop chance with Looting"
topic_id: core.server.looting-chance
kind: guide
folders:
  - server_scripts
examples:
  - core.server.looting-chance.example1
---

Save this in `kubejs/server_scripts/looting-chance.js`. Start the server.

```javascript
// Handle entity loot tables.
ServerEvents.entityLootTables(event=>{
	// Replace the pig table with the supplied builder.
	event.addEntity('minecraft:pig',table=>{
		// Set zero base chance and add one per Looting level.
		table.addPool(pool=>pool.addItem('minecraft:carrot').randomChanceWithLooting(0,1))
	})
})
```

## What it does

The carrot did not appear without Looting. With Looting III it dropped alongside the other items.

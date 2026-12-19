---
title: "Smelt raw iron"
topic_id: core.recipes.add-smelting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smelting.example1
---

Save this in `kubejs/server_scripts/add-smelting.js`. Start the server.

```javascript
// Register a furnace recipe.
ServerEvents.recipes(event => {
	// Give the result and input, then set experience, cooking ticks and recipe ID.
	event.smelting('minecraft:iron_ingot', 'minecraft:raw_iron').xp(0.7).cookingTime(200).id('kubejs:iron')
})
```

## What it does

Raw iron matched and produced an iron ingot. The recipe stores 0.7 XP and 200 ticks. Dirt did not match.

---
title: "Blast raw gold"
topic_id: core.recipes.add-blasting
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-blasting.example1
---

Save this in `kubejs/server_scripts/add-blasting.js`. Start the server.

```javascript
// Register a blast furnace recipe.
ServerEvents.recipes(event => {
	// Give the result, input, experience and duration in ticks.
	event.blasting('minecraft:gold_ingot', 'minecraft:raw_gold', 1, 100).id('kubejs:gold')
})
```

## What it does

Raw gold matched and produced one gold ingot. The recipe stores one XP and 100 ticks. Dirt did not match.

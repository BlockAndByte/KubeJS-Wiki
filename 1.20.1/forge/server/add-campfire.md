---
title: "Cook cod on a campfire"
topic_id: core.recipes.add-campfire
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-campfire.example1
---

Save this in `kubejs/server_scripts/add-campfire.js`. Start the server.

```javascript
// Register a campfire recipe.
ServerEvents.recipes(event => {
	// Give the result, input, experience and duration in ticks.
	event.campfireCooking('minecraft:cooked_cod', 'minecraft:cod', 0.35, 600).id('kubejs:cod')
})
```

## What it does

Cod matched and produced cooked cod. The recipe stores 0.35 XP and 600 ticks. Dirt did not match.

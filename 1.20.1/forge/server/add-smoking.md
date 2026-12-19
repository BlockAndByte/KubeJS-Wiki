---
title: "Smoke beef"
topic_id: core.recipes.add-smoking
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-smoking.example1
---

Save this in `kubejs/server_scripts/add-smoking.js`. Start the server.

```javascript
// Register a smoker recipe.
ServerEvents.recipes(event => {
	// Give the result, input and experience, then set the duration in ticks.
	event.smoking('minecraft:cooked_beef', 'minecraft:beef', 0.35).cookingTime(100).id('kubejs:beef')
})
```

## What it does

Beef matched and produced cooked beef. The recipe stores 0.35 XP and 100 ticks. Dirt did not match.

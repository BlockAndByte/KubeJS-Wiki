---
title: "Add a shapeless recipe"
topic_id: core.recipes.add-shapeless
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.add-shapeless.example1
---

Save this in `kubejs/server_scripts/add-shapeless.js`. Start the server.

```javascript
// Replace the original flint and steel recipe.
ServerEvents.recipes(event => {
	// Remove its vanilla ID.
	event.remove({ id: 'minecraft:flint_and_steel' })
	// Give the result first and the unordered ingredients second.
	event.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot','minecraft:flint']).id('kubejs:steel')
})
```

## What it does

Place an iron ingot and flint in any two slots. Both tested arrangements produced flint and steel after a reload. Coal in place of iron gave no output. A granite recipe with diorite and quartz fit a 2×2 or 3×3 grid. A 1×1 grid lacked room for both ingredients. The recipe reported a crafting table icon and enabled notifications.

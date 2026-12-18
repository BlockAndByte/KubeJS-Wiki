---
title: Generate a recipe from data
topic_id: core.server.generate-a-recipe-from-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.generate-a-recipe-from-data.example
section: Server scripts
related:
  - core.server.generate-a-loot-table
  - core.server.generate-an-advancement
  - core.server.register-a-configured-feature
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `ServerEvents.generateData` and `event.json()` to generate a recipe resource. This example uses the vanilla coal-and-stick torch pattern under its own recipe ID.

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('kubejs:recipe/generated_torch', {
		type: 'minecraft:crafting_shaped',
		pattern: ['C', 'S'],
		key: { C: 'minecraft:coal', S: 'minecraft:stick' },
		result: { id: 'minecraft:torch', count: 4 }
	})
})
```

## What it does

Adds a recipe that crafts four torches from coal above a stick.

[Compare modifiers by recipe type](../../recipes/modifiers/recipe-modifier-guide.md)

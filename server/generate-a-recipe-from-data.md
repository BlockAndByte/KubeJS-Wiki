---
layout: wiki
title: "Generate a recipe from data"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `ServerEvents.generateData` and `event.json()` to generate a recipe resource. This example uses the vanilla coal-and-stick torch pattern under its own recipe ID.

```javascript
// Generate the data files configured below.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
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

[Compare modifiers by recipe type](recipe-modifier-guide.md)

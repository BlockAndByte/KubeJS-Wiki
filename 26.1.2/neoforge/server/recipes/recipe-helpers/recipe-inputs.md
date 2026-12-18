---
title: Inspect input component values
topic_id: core.server.recipe-inputs
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-inputs.example
section: Server scripts
related:
  - core.server.guide-matches-record
  - core.server.recipe-path
  - core.server.recipe-outputs
  - core.server.recipe-output-names
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-inputs ' +
			recipe
				.inputValues()
				.map(v => v.key.name)
				.join(', ')
	)
})
```

## What it does

The glass recipe has two input fields, `ingredient` and `cookingtime`. Cooking time counts as a field here even though it is not an item.

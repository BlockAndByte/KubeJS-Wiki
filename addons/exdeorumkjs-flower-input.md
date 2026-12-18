---
layout: wiki
title: "Inspect the tall flower compost ingredient"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Read the original recipe data without changing the recipe.

```javascript
// Inspect the recipe before any script replacements.
ServerEvents.recipes(event => {
	// Find the recipe by its exact identifier.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'exdeorum:barrel_compost/tall_flowers') return
		// Read the fields directly from the original JSON.
		const data = recipe.json
		console.info('compost ingredient ' + (data.get('ingredient').asString))
	})
})
```

## What it does

The compost recipe names a tag. In the tested installation the ingredient reader rejected this tag for both compost and water crucible recipes. An individual sunflower parsed successfully on copies, but that narrows the ingredient.

---
title: Inspect an alchemy table recipe
topic_id: addon.neovitae.neovitae-alchemy-input
kind: guide
addon_id: neovitae
folders:
  - server_scripts
examples:
  - addon.neovitae.neovitae-alchemy-input.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the original recipe data without changing the recipe.

## Syntax

Read `recipe.json` from the matching entry in `event.originalRecipes`. The `input` field is a JSON array.

## Example

```javascript
// Inspect the recipe before any script replacements.
ServerEvents.recipes(event => {
	// Find the recipe by its exact identifier.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'neovitae:alchemytable/reagent_air') return
		// Read the fields directly from the original JSON.
		const data = recipe.json
		console.info('table recipe ' + (data.get('input').jsonArray))
	})
})
```

## What it does

The air reagent recipe stores its inputs in a list. This check leaves the original recipe unchanged.

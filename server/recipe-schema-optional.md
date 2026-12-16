---
layout: wiki
title: "Check for a missing schema field"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-schema-optional ' + (recipe.getSchema().getOptionalKey('missing_field') == null)
	)
})
```

## What it does

Checks a field name that is absent from the schema. The lookup returns `null`.

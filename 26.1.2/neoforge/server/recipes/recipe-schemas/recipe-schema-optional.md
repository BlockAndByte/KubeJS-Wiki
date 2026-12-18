---
title: Check for a missing schema field
topic_id: core.server.recipe-schema-optional
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-schema-optional.example
section: Server scripts
related:
  - core.server.recipe-shape-two
  - core.server.recipe-shape-build-id
  - core.server.recipe-schema-generated
  - core.server.recipe-shape-functions
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-schema-optional ' + (recipe.schema.getOptionalKey('missing_field') == null)
	)
})
```

## What it does

Checks a field name that is absent from the schema. The lookup returns `null`.

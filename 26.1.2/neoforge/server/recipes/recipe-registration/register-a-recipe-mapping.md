---
title: Register a recipe mapping
topic_id: core.server.register-a-recipe-mapping
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-recipe-mapping.example
section: Server scripts
related:
  - core.server.override-a-special-recipe-flag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Handle ServerEvents.recipeMappingRegistry with the callback below.
ServerEvents.recipeMappingRegistry(event => {
	// Register using the values below.
	// Alias, recipe type ID.
	event.register('kubejs:audit_smelting', 'minecraft:smelting')
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Get recipe function using the values below.
	// Output, input.
	event
		.getRecipeFunction('kubejs:audit_smelting')('minecraft:glass', 'minecraft:sand')
		.id('kubejs:audit_mapped_glass')
})
```

## What it does

Creates a namespaced alias for the smelting helper. The resulting furnace recipe smelts sand into glass and rejects dirt.

## Modifiers

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}

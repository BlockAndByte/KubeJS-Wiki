---
title: "Combine output names in a recipe ID"
topic_id: core.startup.recipe-output-array-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.recipe-output-array-id.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/recipe-output-array-id.js`

```javascript
// Combine output names in a recipe ID.
StartupEvents.recipeSchemaRegistry(event => {
	const key = event.components.outputItemArray().key('products')
	const n = event.namespace('audit')
	// Combine output names in a recipe ID.
	n.registerBasic('multiple', key)
	global.multiple = n.get('multiple').schema.uniqueOutputArrayId(key)
})
```

## What it does

`schema.uniqueOutputArrayId(key)` combined iron and gold ingot IDs in array order as `iron_ingot_gold_ingot`. Reinitializing the values and reading the same JSON again gave the same name. This checks the schema naming function only.

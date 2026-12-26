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

## Syntax

`schema.uniqueOutputArrayId(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `key` | Output field whose entries supply the generated ID. |

Select the array key that supplies the output names. The script configures the naming rule. The ingot IDs below came from a separate check.

## Example

```javascript
// Combine output names in a recipe ID.
StartupEvents.recipeSchemaRegistry(event => {
	// Use the products array as the source of output IDs.
	const key = event.components.outputItemArray().key('products')
	// Select the namespace for the multiple-output schema.
	const n = event.namespace('audit')
	// Combine output names in a recipe ID.
	n.registerBasic('multiple', key)
	global.multiple = n.get('multiple').schema.uniqueOutputArrayId(key)
})
```

## What it does

`schema.uniqueOutputArrayId(key)` combined iron and gold ingot IDs in array order as `iron_ingot_gold_ingot`. Reinitializing the values and reading the same JSON again gave the same name. This checks the schema naming function only.

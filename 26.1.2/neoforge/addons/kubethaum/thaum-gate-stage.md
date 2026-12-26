---
title: Set a stage on a recipe copy
topic_id: addon.kubethaum.thaum-gate-stage
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-gate-stage.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Set stage one on a copy of the Alumentum recipe.

## Syntax

`Thaumaturge.requireResearch(copy, entryId, stage)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `copy` | `copy` | Temporary recipe copy to which the research requirement is added. |
| `entryId` | `'thaumaturge:alumentum'` | Research entry required to proceed. |
| `stage` | `1` | Required progress within the named research entry. |

`Thaumaturge.requireResearch(copy, entryId, stage)` also records the required stage. Inspect the serialized copy.

## Example

```javascript
// Set stage one on a copy of the Alumentum recipe.
ServerEvents.recipes(event => {
	// Read the schema for a Thaumaturge crucible.
	const schema = event.recipeSchemaStorage.namespaces.get('thaumaturge').get('crucible').schema
	// Get the matching recipe function.
	const type = event.getRecipeFunction('thaumaturge:crucible')
	// Find the original Alumentum recipe.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'thaumaturge:crucible/alumentum') return
		// Make a separate copy for the research condition.
		// Source line, type, ID, json.
		const copy = schema.deserialize(recipe.sourceLine, type, String(id), recipe.json.deepCopy())
		// Recipe, entry, stage.
		Thaumaturge.requireResearch(copy, 'thaumaturge:alumentum', 1)
		copy.serialize()
		console.info('Staged condition ' + String(copy.json.get('research')))
	})
})
```

## What it does

The log shows the Alumentum research entry and stage one. The script changes only a copy. It leaves the original recipe available under its existing conditions.

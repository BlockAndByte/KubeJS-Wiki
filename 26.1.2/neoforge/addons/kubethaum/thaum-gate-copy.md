---
title: Check research on a crucible recipe
topic_id: addon.kubethaum.thaum-gate-copy
kind: guide
addon_id: kubethaum
folders:
  - server_scripts
examples:
  - addon.kubethaum.thaum-gate-copy.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the research condition from a copy of the Alumentum recipe.

## Syntax

`Thaumaturge.requireResearch(copy, entryId)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `copy` | `copy` | Temporary recipe copy to which the research requirement is added. |
| `entryId` | `'thaumaturge:alumentum'` | Research entry required to proceed. |

`Thaumaturge.requireResearch(copy, entryId)` sets an entry requirement on the temporary recipe. Serialize the copy to inspect it.

## Example

```javascript
// Read the research condition from a copy of the Alumentum recipe.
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
		// Recipe, entry.
		Thaumaturge.requireResearch(copy, 'thaumaturge:alumentum')
		copy.serialize()
		console.info('Entry condition ' + String(copy.json.get('research')))
	})
})
```

## What it does

The log shows the Alumentum research entry. The script changes only a copy. It leaves the original recipe available under its existing conditions.

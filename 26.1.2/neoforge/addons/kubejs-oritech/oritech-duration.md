---
title: Convert a pulverizer duration to ticks
topic_id: addon.kubejs-oritech.oritech-duration
kind: guide
addon_id: kubejs-oritech
folders:
  - server_scripts
examples:
  - addon.kubejs-oritech.oritech-duration.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Inspect the processing time on a copy of the bone recipe.

## Syntax

`copy.timeInSeconds(seconds)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `seconds` | `6` | Length of time in seconds. |

`copy.timeInSeconds(seconds)` sets the duration on a copy. Serialize the copy and read `time` in ticks.

## Example

```javascript
// Read the installed pulverizer recipe when recipes load.
ServerEvents.recipes(event => {
	// Look up the pulverizer schema.
	const schema = event.recipeSchemaStorage.namespaces.get('oritech').get('pulverizer').schema
	// Get the matching recipe function.
	const type = event.getRecipeFunction('oritech:pulverizer')
	// Select the recipe that turns bone into bone meal.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'oritech:pulverizer/bone') return
		// Change a separate copy so the original stays intact.
		// Source line, type, ID, json.
		const copy = schema.deserialize(recipe.sourceLine, type, String(id), recipe.json.deepCopy())
		copy.timeInSeconds(6)
		copy.serialize()
		console.info('Pulverizer timeInSeconds ' + copy.json.get('time').asInt)
	})
})
```

## What it does

The timeInSeconds call converts 6 seconds to 120 ticks. Only the copy changes. The installed recipe still takes 50 ticks.

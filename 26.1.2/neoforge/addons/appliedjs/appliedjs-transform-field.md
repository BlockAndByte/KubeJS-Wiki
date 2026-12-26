---
title: Check a transform recipe for a circumstance
topic_id: addon.appliedjs.appliedjs-transform-field
kind: guide
addon_id: appliedjs
folders:
  - server_scripts
examples:
  - addon.appliedjs.appliedjs-transform-field.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the original recipe data without changing the recipe.

## Syntax

`data.has(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'circumstance'` | Value to check with `has`. |

Read `recipe.json` from `event.originalRecipes`. Check `data.has('circumstance')` before using the transform schema.

## Example

```javascript
// Inspect the recipe before any script replacements.
ServerEvents.recipes(event => {
	// Find the recipe by its exact identifier.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'ae2:transform/fluix_crystal') return
		// Read the fields directly from the original JSON.
		const data = recipe.json
		console.info('a circumstance ' + (data.has('circumstance')))
	})
})
```

## What it does

The fluix crystal recipe omits the circumstance. Reading this recipe through the transform schema raised a missing component error. Reading its original JSON lets you detect the omission first.

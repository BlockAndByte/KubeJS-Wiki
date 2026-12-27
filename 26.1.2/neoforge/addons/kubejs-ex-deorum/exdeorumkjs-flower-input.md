---
title: Inspect the tall flower compost ingredient
topic_id: addon.kubejs-ex-deorum.exdeorumkjs-flower-input
kind: guide
addon_id: kubejs-ex-deorum
folders:
  - server_scripts
examples:
  - addon.kubejs-ex-deorum.exdeorumkjs-flower-input.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Read the original recipe data without changing the recipe.

> Ex Deorum 4.0 reports a missing `ExDeorumKubeJsPlugin` at startup. The separate ExDeorumKJS 2601.2.0 plugin loaded and the world opened with this example. Check both plugin entries in the log when diagnosing registration problems.

## Syntax

`data.get(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'ingredient'` | Selects the entry to read. |

`recipe.json.get('ingredient').asString` Read the original compost ingredient before editing it. This does not repair the missing tag.

## Example

```javascript
// Inspect the recipe before any script replacements.
ServerEvents.recipes(event => {
	// Find the recipe by its exact identifier.
	event.originalRecipes.forEach((id, recipe) => {
		if (String(id) !== 'exdeorum:barrel_compost/tall_flowers') return
		// Read the fields directly from the original JSON.
		const data = recipe.json
		console.info('compost ingredient ' + (data.get('ingredient').asString))
	})
})
```

## What it does

The original recipe logged `#minecraft:tall_flowers`. Ex Deorum 4.0 reported that the tag was missing even with only ExDeorumKJS and the required scripting dependencies loaded alongside Yeetus Experimentus.

## Issues

> In the tested installation the ingredient reader rejected this tag for both compost and water crucible recipes. An individual sunflower parsed successfully on copies, but that narrows the ingredient.

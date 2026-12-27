---
title: Dye a bundle
topic_id: core.server.recipe-black-bundle
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-black-bundle.example
section: Server scripts
related:
  - core.server.recipe-shield-decoration
  - core.server.recipe-black-banner-duplicate
  - core.server.recipe-leather-boots-dyed
  - core.server.recipe-map-extending
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Recreate the vanilla `minecraft:crafting_transmute` recipe under its original ID. The input accepts the bundles tag. Black dye is the material and the output is a black bundle.

## Syntax

`event.custom(json).merge(fields).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `json` | `{ type: 'minecraft:crafting_transmute' }` | JSON definition to register. |
| `fields` | `{ category: 'equipment', input: '#minecraft:bundles', material: 'minecraft:black_dye', result: { id: 'minecraft:black_bundle' } }` | Fields to add or replace while retaining other fields. |
| `group` | `'bundle_dye'` | Recipe book group for related recipes. |
| `id` | `id` | Sets the recipe identifier. |

`event.custom({ type: … })` selects the vanilla serializer. Supply its fields with `.merge(fields)` and set the recipe ID with `.id(id)`.

`input` selects the bundle, `material` supplies the dye and `result` sets the new bundle color.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:black_bundle'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the recipe described by the JSON object below.
	event.custom(
		{
			type: 'minecraft:crafting_transmute'
		}
	).merge({
		category: 'equipment',
		input: '#minecraft:bundles',
		material: 'minecraft:black_dye',
		result: {
			id: 'minecraft:black_bundle'
		}
	}).group('bundle_dye').id(id)
})
```

## What it does

Combines a bundle with black dye to make a black bundle. The recipe consumes the dye.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Equipment category | `.id(id)` | `.merge({ category: 'equipment' }).id(id)` |

Use the field names in the example when changing this recipe.

{% include modifiers.md type="component" %}

Pass `category` through `.merge()`. This recipe has no KubeJS component named `category`, so `.set('category', …)` raises an error.

## Issues

> The transmutation recipe accepted `.keepIngredient()` and `.modifyResult()`, but the dye was still consumed and the output stayed a black bundle. Use the recipe’s `result` field to set the output.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

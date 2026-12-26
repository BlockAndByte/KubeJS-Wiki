---
title: Look up a recipe helper
topic_id: core.server.look-up-recipe-helper
kind: guide
folders:
  - server_scripts
examples:
  - core.server.look-up-recipe-helper.example
section: Server scripts
related:
  - core.server.find-recipe-ids
  - core.server.find-recipes
  - core.server.for-each-recipe
  - core.server.use-namespaced-recipe-helper
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use `event.getRecipeFunction` to look up the helper used for the vanilla stone recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

## Syntax

`event.getRecipeFunction(type)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:smelting'` | Recipe type to look up. |

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.getRecipeFunction(type)` returns a helper. Pass the output first and the input second to this smelting helper.

Runs while recipes are being built.

`event.getRecipeFunction('minecraft:smelting')` Store the recipe function result in smelt.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:stone'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Store the recipe function result in smelt.
	const smelt = event.getRecipeFunction('minecraft:smelting')
	// Output, input.
	smelt('minecraft:stone', 'minecraft:cobblestone').xp(0.1).cookingTime(200).id(id)
})
```

## Recipe preview

{% include recipes.html ids="stone" %}

## What it does

Smelts one cobblestone into one stone.

## Modifiers

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="cooking" %}

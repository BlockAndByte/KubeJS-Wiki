---
title: Keep a crafting ingredient
topic_id: core.server.keep-a-crafting-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.keep-a-crafting-ingredient.example
section: Server scripts
related:
  - core.server.group-recipes
  - core.server.hide-recipe-notifications
  - core.server.merge-recipe-json
  - core.server.modify-a-crafting-result
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Call `.keepIngredient(slotFilter)` on a crafting recipe to return the matching ingredient itself after crafting.

## Syntax

`event.shapeless(output, ingredients)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:mushroom_stew'` | The item or stack produced by the recipe. |
| `ingredients` | `[ 'minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:bowl' ]` | Required ingredients, in any order. Ingredient actions determine what remains after crafting. |

`.keepIngredient('minecraft:bowl')` — Keeps the selected ingredient after crafting.

`.ingredientAction(ingredient, action)` is the Java alternative. Use one version at a time.

## Examples

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:mushroom_stew'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'minecraft:mushroom_stew',
		[
			'minecraft:brown_mushroom',
			'minecraft:red_mushroom',
			'minecraft:bowl'
		]
	).keepIngredient('minecraft:bowl').id(id)
})
```

### Recipe preview

{% include recipes.html ids="mushroom_stew" %}

## What it does

Crafts mushroom stew and returns the bowl. Both mushrooms are consumed.

## Use a Java ingredient action
{: #java-action}

Run this alternative on its own. The built-in keep action returns the same bowl as `.keepIngredient()`.

```javascript
// Load the KeepAction Java class.
const $KeepAction = Java.loadClass('dev.latvian.mods.kubejs.recipe.ingredientaction.KeepAction')

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:mushroom_stew'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'minecraft:mushroom_stew',
		[
			'minecraft:brown_mushroom',
			'minecraft:red_mushroom',
			'minecraft:bowl'
		]
	// Filter, action.
	).ingredientAction('minecraft:bowl', $KeepAction.INSTANCE).id(id)
})
```

### Recipe preview

{% include recipes.html ids="mushroom_stew" %}

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}

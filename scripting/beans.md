---
layout: wiki
title: "Beans and explicit getters"
section: Scripting basics
---

Beans let a script read certain Java getters as properties. The two examples below add the same vanilla birch planks recipe. The difference is how they read the output item's ID.

Choose one example. Both use the same recipe ID, so there is no need to install both.

## With beans

Save this example as `kubejs/server_scripts/birch-beans.js`, then run `/reload`.

```javascript
// Recreate the vanilla birch planks recipe.
ServerEvents.recipes(event => {
	// Prepare the recipe output of four birch planks.
	const output = Item.of('minecraft:birch_planks', 4)
	// Read the output item ID through the bean property.
	const recipeId = output.id
	// Remove the existing recipe before reusing its ID.
	event.remove({ id: recipeId })
	// Add the vanilla recipe using the prepared output stack.
	event.shapeless(output, ['#minecraft:birch_logs']).group('planks').id(recipeId)
})
```

### Recipe preview
{: data-recipes="birch_planks"}

## Without beans

Use this example instead, saved as `kubejs/server_scripts/birch-methods.js`, then run `/reload`.

```javascript
// Recreate the vanilla birch planks recipe.
ServerEvents.recipes(event => {
	// Prepare the recipe output of four birch planks.
	const output = Item.of('minecraft:birch_planks', 4)
	// Read the output item ID through the explicit getter.
	const recipeId = output.getId()
	// Remove the existing recipe before reusing its ID.
	event.remove({ id: recipeId })
	// Add the vanilla recipe using the prepared output stack.
	event.shapeless(output, ['#minecraft:birch_logs']).group('planks').id(recipeId)
})
```

### Recipe preview
{: data-recipes="birch_planks"}

## What it does

Both examples craft four birch planks from a birch log. `output.id` and `output.getId()` both read `minecraft:birch_planks`. That ID is used to remove and recreate the vanilla recipe.

| With beans | Explicit method | Result in this example |
| --- | --- | --- |
| `output.id` | `output.getId()` | `minecraft:birch_planks` |

The shorthand is specific to the binding on the object. A successful getter example does not establish that every similarly named property is writable. Keep arguments when a method requires them, such as `getIntOr('visits', 0)`.

[Add a shapeless recipe](../server/add-shapeless-recipe.md) or [learn about persistent data](persistent-data.md).

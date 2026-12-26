---
title: Beans and explicit getters
topic_id: core.scripting.beans
kind: concept
folders:
  - server_scripts
examples:
  - core.scripting.beans.example
section: Scripting basics
related:
  - core.scripting.global
  - core.scripting.persistent-data
---

Beans let a script read certain getters as properties. The two examples below add the same vanilla birch planks recipe. The difference is how they read the output item's ID.

Choose one example. Both use the same recipe ID, so there is no need to install both.

## Syntax

`event.shapeless(output, ingredients).group(group).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `output` | The item or stack produced by the recipe. |
| `ingredients` | `['#minecraft:birch_logs']` | The ingredients to consume. Their order in the grid does not matter. |
| `group` | `'planks'` | Recipe book group for related recipes. |
| `id` | `recipeId` | Sets the recipe identifier. |

`.group('planks')` — Sets the recipe book group.

## With beans

Save this example as `kubejs/server_scripts/birch-beans.js`, then run `/reload`.

```javascript
// Recreate the vanilla birch planks recipe.
ServerEvents.recipes(event => {
	// Prepare the recipe output of four birch planks.
	// Item, count.
	const output = Item.of('minecraft:birch_planks', 4)
	// Read the output item ID through the bean property.
	const recipeId = output.id
	// Remove the existing recipe before reusing its ID.
	event.remove({ id: recipeId })
	// Add the vanilla recipe using the prepared output stack.
	// Result, ingredients in any order.
	event.shapeless(output, ['#minecraft:birch_logs']).group('planks').id(recipeId)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

## Without beans

Use this example instead, saved as `kubejs/server_scripts/birch-methods.js`, then run `/reload`.

```javascript
// Recreate the vanilla birch planks recipe.
ServerEvents.recipes(event => {
	// Prepare the recipe output of four birch planks.
	// Item, count.
	const output = Item.of('minecraft:birch_planks', 4)
	// Read the output item ID through the explicit getter.
	const recipeId = output.getId()
	// Remove the existing recipe before reusing its ID.
	event.remove({ id: recipeId })
	// Add the vanilla recipe using the prepared output stack.
	// Result, ingredients in any order.
	event.shapeless(output, ['#minecraft:birch_logs']).group('planks').id(recipeId)
})
```

### Recipe preview

{% include recipes.html ids="birch_planks" %}

## What it does

Both examples craft four birch planks from a birch log. `output.id` and `output.getId()` both read `minecraft:birch_planks`. That ID is used to remove and recreate the vanilla recipe.

| With beans | Explicit method | Result in this example |
| --- | --- | --- |
| `output.id` | `output.getId()` | `minecraft:birch_planks` |

The shorthand is specific to the binding on the object. A successful getter example does not establish that every similarly named property is writable. Keep arguments when a method requires them, such as `getIntOr('visits', 0)`.

## Bean reference

Bean properties belong to specific objects. The table lists the pairs verified so far in KubeJS 26.1.2-8.0.8. The object and loaded mods determine what else is available.

| Category | Object | Bean property | Explicit method | What it reads |
| --- | --- | --- | --- | --- |
| Item | Item stack | `stack.empty` | `stack.isEmpty()` | Whether the stack is empty |
| Item | Item stack | `stack.id` | `stack.getId()` | The item's registry ID |
| Item | Item stack | `stack.mod` | `stack.getMod()` | The item's namespace |
| Entity | Chicken | `entity.alive` | `entity.isAlive()` | Whether the entity is alive |
| Entity | Chicken | `entity.health` | `entity.getHealth()` | Current health |
| Entity | Chicken | `entity.health = 2` | `entity.setHealth(2)` | Sets current health. Both forms read back as 2. |
| Entity | Chicken | `entity.id` | `entity.getId()` | The entity's numeric runtime ID |
| Entity | Chicken | `entity.maxHealth` | `entity.getMaxHealth()` | Maximum health |
| Entity | Chicken | `entity.pitch` | `entity.getPitch()` | Vertical rotation |
| Entity | Chicken | `entity.removed` | `entity.isRemoved()` | Whether the entity has been removed |
| Entity | Chicken | `entity.x` | `entity.getX()` | X position |
| Entity | Chicken | `entity.y` | `entity.getY()` | Y position |
| Entity | Chicken | `entity.yaw` | `entity.getYaw()` | Horizontal rotation |
| Entity | Chicken | `entity.z` | `entity.getZ()` | Z position |

### Bean forms

| Form | How to recognize it | What to check |
| --- | --- | --- |
| Getter | `object.value` reads a value exposed by a no-argument getter | Compare the property and the explicit method on the same object |
| Boolean getter | `object.empty` reads a flag exposed by an `is…()` method | Check both flag values where possible |
| Setter | `object.value = newValue` writes through an available one-argument bean setter | Verify the assignment and read back the result |

[Add a shapeless recipe](../server/recipes/add-recipes/add-shapeless-recipe.md) or [learn about persistent data](persistent-data.md).

---
title: Add a smoking recipe
topic_id: core.server.add-smoking-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.add-smoking-recipe.example
section: Server scripts
related:
  - core.server.add-smithing-recipe
  - core.server.add-a-smithing-trim
  - core.server.add-stonecutting-recipe
  - core.server.use-an-item-tag-in-a-recipe
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.smoking` with the vanilla potato recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:baked_potato_from_smoking'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the smoker recipe configured below.
	// Output, input.
	event.smoking(
		'minecraft:baked_potato',
		'minecraft:potato'
	).xp(0.35).cookingTime(100).id(id)
})
```

## Recipe preview

{% include recipes.html ids="baked_potato_from_smoking" %}

## What it does

Smokes one potato into one baked potato in 100 ticks.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cooking" %}

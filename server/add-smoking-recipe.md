---
layout: wiki
title: "Add a smoking recipe"
section: Server scripts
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

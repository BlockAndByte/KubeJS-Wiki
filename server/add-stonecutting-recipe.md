---
layout: wiki
title: "Add a stonecutting recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.stonecutting` with the vanilla stone bricks recipe. The script removes the existing entry and registers it again under the same vanilla recipe ID.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:stone_bricks_from_stone_stonecutting'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add the stonecutter recipe configured below.
	event.stonecutting(
		'minecraft:stone_bricks',
		'minecraft:stone'
	).id(id)
})
```

## Recipe preview

{% include recipes.html ids="stone_bricks_from_stone_stonecutting" %}

## What it does

Cuts one stone into one stone bricks item.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="cutting" %}

## Issues
{: #issues}

> Calling `.group()` on a stonecutting recipe left its group empty after loading. The recipe still cut stone into stone bricks.

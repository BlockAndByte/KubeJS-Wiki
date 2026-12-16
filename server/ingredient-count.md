---
layout: wiki
title: "Change an ingredient count"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in stick.
	const stick = Ingredient.of('minecraft:stick')
	// Store the with count result in three.
	const three = stick.withCount(3)
	console.info(
		'ingredient-count ' +
			(stick.asStack().count() +
				' ' +
				three.count() +
				' ' +
				three.ingredient().test(Item.of('minecraft:stick')))
	)
})
```

## What it does

`asStack()` defaults to one stick. `withCount(3)` sets the required count to three. `ingredient()` reads the underlying item test separately.

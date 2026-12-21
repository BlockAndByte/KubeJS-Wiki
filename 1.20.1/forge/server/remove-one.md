---
title: "Remove a recipe inside a callback"
topic_id: core.recipes.remove-one
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.remove-one.example1
---

Save this in `kubejs/server_scripts/remove-one.js`. Start the server.

## Syntax

`r.remove()`

Select the diamond hoe with `event.forEachRecipe`. Remove the recipe passed to the callback.

## Example

```javascript
// Handle recipe loading.
ServerEvents.recipes(event => {
	// Select the diamond hoe recipe ID and remove the matching recipe.
	event.forEachRecipe({id:'minecraft:diamond_hoe'},r=>r.remove())
})
```

## What it does

Calling `r.remove()` removed the selected recipe. The recipe manager no longer had the diamond hoe recipe after loading. In `ServerEvents.recipes`, removing the stone pickaxe by ID took its match count from one to zero. After loading, the stone axe was still present and the stone pickaxe was absent.

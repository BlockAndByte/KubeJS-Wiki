---
title: Replace a recipe input
topic_id: core.server.replace-recipe-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.replace-recipe-input.example
section: Server scripts
related:
  - core.server.remove-recipe
  - core.server.remove-a-recipe-after-load
  - core.server.replace-recipe-output
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use `event.replaceInput(filter, oldInput, newInput)` to change the ingredient in a matching recipe. This example keeps the vanilla paper recipe ID and changes its ingredient.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Replace the matching recipe ingredient.
	// Filter, original, replacement.
	event.replaceInput({ id: 'minecraft:paper' }, 'minecraft:sugar_cane', 'minecraft:bamboo')
})
```

## Recipe preview

{% include recipes.html ids="paper_bamboo" %}

## What it does

Changes the vanilla paper recipe to use three bamboo in a row. It still produces three paper. The original sugar cane no longer matches this recipe.

---
layout: wiki
title: "Keep a diamond\u2019s name when energizing it"
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Name a diamond Orchard in an anvil and use it in the energizing orb. The method copies component changes from the first input, so other modified components can transfer too.

```javascript
// Transfer the diamond's component changes to the finished crystal.
PowahEvents.energizingComplete(event => {
	// Limit the transfer to the niotic crystal recipe.
	if (String(event.recipeId) === 'powah:energizing/niotic_crystal') {
		event.copyComponentsFromInput(0)
	}
})
```

## What it does

The niotic crystal kept the name Orchard. The same name on an emerald did not transfer to its spirited crystal because the recipe ID differed.

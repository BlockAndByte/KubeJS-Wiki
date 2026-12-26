---
title: "Match food that has not spoiled"
topic_id: addon.kubejs-tfc.match-food-that-has-not-spoiled
kind: guide
addon_id: kubejs-tfc
section: Addons
folders:
  - server_scripts
examples:
  - addon.kubejs-tfc.match-food-that-has-not-spoiled.example1
---

Requires [KubeJS TFC 2.1.0](overview.md).

Save this in `kubejs/server_scripts/kubejs-tfc_match-food-that-has-not-spoiled.js`. Restart Minecraft.

## Syntax

`TFC.ingredient.notRotten().test(stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `apple` | Item stack to use. |

`notRotten()` creates an ingredient test. `test(stack)` returns whether the stack matches.

## Example

```javascript
// Match fresh food at login.
PlayerEvents.loggedIn(event => {
	// Use a freshly created green apple.
	const apple = Item.of('tfc:food/green_apple')
	// Check the stack against the freshness requirement.
	const matches = TFC.ingredient.notRotten().test(apple)
	console.info('Fresh apple: ' + matches)
})
```

## What it does

The fresh apple matched. A spoiled apple matched the separate rotten ingredient. This does not change any recipe.

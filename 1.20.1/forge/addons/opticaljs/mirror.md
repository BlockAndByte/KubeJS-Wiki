---
title: "Find the focusing mirror recipe"
topic_id: addon.opticaljs.mirror
kind: guide
addon_id: opticaljs
section: Addons
folders:
  - server_scripts
examples:
  - addon.opticaljs.mirror.example1
---

Requires [OpticalJS 1.1.1](https://www.curseforge.com/minecraft/mc-mods/opticaljs/files/6145406).

`kubejs/server_scripts/opticaljs_mirror.js`

## Syntax

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'create_optical:focusing/focusing_mirror' }` | Limits which entries the call affects. |
| `callback` | `recipe => { … }` | Receives each recipe matching the filter. |

`event.forEachRecipe(filter, callback)` finds the original recipe by ID. Run this lookup before replacing the mirror recipe because the replacement has a different ID.

## Example

```javascript
// Look up the existing mirror recipe instead of replacing it.
ServerEvents.recipes(event => {
	// Match the original focusing recipe ID and log its recipe type.
	event.forEachRecipe({ id: 'create_optical:focusing/focusing_mirror' }, recipe => {
		console.info(recipe.getType())
	})
})
```

## What it does

The existing recipe matched the filter and reported `create_optical:focusing`. This example uses the core recipe filter with Create Optical installed. It does not test the OpticalJS recipe constructor.

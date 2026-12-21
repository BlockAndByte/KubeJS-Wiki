---
title: "Inspect a Clibano recipe"
topic_id: addon.forbidden-arcanus-js.clibano
kind: guide
addon_id: forbidden-arcanus-js
section: Addons
folders:
  - server_scripts
examples:
  - addon.forbidden-arcanus-js.clibano.example1
---

Requires [Forbidden Arcanus JS 2001.1.1](https://www.curseforge.com/minecraft/mc-mods/forbidden-arcanus-js/files/7779109).

`kubejs/server_scripts/forbidden-arcanus-js_clibano.js`

## Syntax

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'forbidden_arcanus:clibano_combustion/arcane_crystal_dust_from_clibano_combusting' }` | Selects the recipes this call applies to. |
| `callback` | `recipe => { … }` | Runs once for each matching recipe. |

## Example

```javascript
// Inspect the existing arcane crystal dust recipe.
ServerEvents.recipes(event => {
	// Match the recipe by ID and print the class of the recipe passed to the callback.
	event.forEachRecipe({ id: 'forbidden_arcanus:clibano_combustion/arcane_crystal_dust_from_clibano_combusting' }, recipe => {
		console.info(recipe.getClass().getSimpleName())
	})
})
```

## What it does

The recipe callback received `ClibanoRecipeJS` for the existing arcane crystal dust recipe. This logs its class name without changing the recipe.

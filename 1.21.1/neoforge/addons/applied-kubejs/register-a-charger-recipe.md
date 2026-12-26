---
title: "Register a charger recipe"
topic_id: addon.applied-kubejs.register-a-charger-recipe
kind: guide
addon_id: applied-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.applied-kubejs.register-a-charger-recipe.example1
---

Requires [Applied KubeJS v1.0.0](overview.md).

Save this in `kubejs/server_scripts/applied-kubejs_register-a-charger-recipe.js`. Restart Minecraft.

## Syntax

`AE2Recipes.charger(event, input, result, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `event` | `event` | Provides the current event. |
| `input` | `'ae2:certus_quartz_crystal'` | Ingredient to process. |
| `result` | `'ae2:charged_certus_quartz_crystal'` | Item or stack produced by the recipe. |
| `id` | `id` | Identifier under which to register the recipe. |

`charger(event, input, result, id)` registers a charger recipe. The shorter registration form omits the ID.

## Example

```javascript
// Rebuild the original charged Certus Quartz recipe.
ServerEvents.recipes(event => {
	// Use the existing recipe ID to keep a single entry.
	const id = 'ae2:charger/charged_certus_quartz_crystal'
	// Remove the existing charger recipe.
	event.remove({ id: id })
	// Supply the recipe event, input, charged result and recipe ID.
	AE2Recipes.charger(event, 'ae2:certus_quartz_crystal', 'ae2:charged_certus_quartz_crystal', id)
})
```

## What it does

The recipe manager contained the charged Certus Quartz recipe under its original ID. This checks registration and serialization.

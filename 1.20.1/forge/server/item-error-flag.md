---
title: "Set the recipe item error flag"
topic_id: core.recipes.item-error-flag
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.item-error-flag.example1
---

Save this in `kubejs/server_scripts/item-error-flag.js`. Start the server.

## Syntax

`event.setItemErrors(enabled)`

Pass true to enable the flag. Restore the saved value after the check.

## Example

```javascript
// Read and restore the setting during recipe loading.
ServerEvents.recipes(event=>{
	// Access the recipe class that holds the flag.
	const Recipe=Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeJS')
	// Save the current setting.
	const original=Recipe.itemErrors
	// Enable item error reporting.
	event.setItemErrors(true)
	// Check the new flag.
	const strict=Recipe.itemErrors
	// Restore the previous setting.
	event.setItemErrors(original)
	// Print the flag and whether restoration succeeded.
	console.info('strict '+[strict,Recipe.itemErrors===original].join('/'))
})
```

## What it does

Use `event.setItemErrors(true)` to turn on the recipe item error flag. The example reads its previous value and restores it after checking the change. This verifies the setting itself. It does not establish which item errors stop a reload.

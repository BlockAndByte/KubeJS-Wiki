---
title: "Create an Occultism output key"
topic_id: addon.occultism-kubejs.create-an-occultism-output-key
kind: guide
addon_id: occultism-kubejs
section: Addons
folders:
  - server_scripts
examples:
  - addon.occultism-kubejs.create-an-occultism-output-key.example1
---

Requires [Occultism KubeJS 1.21.1-neoforge-1.11.0](overview.md).

Save this in `kubejs/server_scripts/occultism-kubejs_create-an-occultism-output-key.js`. Restart Minecraft.

## Syntax

`instance()` retrieves the component from its type. `outputKey(name)` builds a named key for recipe outputs.

## Example

```javascript
// Inspect the recipe result component at server start.
ServerEvents.loaded(event => {
	// Load the component type supplied by Occultism KubeJS.
	const Result = Java.loadClass('com.klikli_dev.occultism_kubejs.component.RecipeResultComponent')
	// Get the component used for results.
	const component = Result.RECIPE_RESULT.instance()
	// Create a named output key for this component.
	const key = component.outputKey('result')
	console.info('Output key available: ' + (key != null))
})
```

## What it does

The recipe result component created an output key named result. This is a schema object and does not add a recipe.

---
title: "Accept a fluid or item in one field"
topic_id: core.startup.schema-mixed
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-mixed.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-mixed.js`

## Syntax

`event.components.inputFluidOrItem()`

The script creates the components by name and saves them in `global.parts`. Inspect `inputFluidOrItem` and `outputFluidOrItem` there. The script alone does not log a conversion. The results below came from reading and writing values with those components.

## Example

```javascript
// Accept a fluid or item in one field.
StartupEvents.recipeSchemaRegistry(event => {
	global.parts = {}
	// List the factories to call and store under their own names.
	const names =
		'inputItem outputItem inputItemArray outputItemArray unwrappedInputItemArray outputItemIdWithCount inputFluid outputFluid inputFluidArray outputFluidArray inputFluidOrItem outputFluidOrItem inputFluidOrItemArray outputFluidOrItemArray'
	names.split(' ').forEach(name => (global.parts[name] = event.components[name]()))
})
```

## What it does

Both `inputFluidOrItem` and `outputFluidOrItem` accepted a stick or a water stack. Their array counterparts wrote two entries when given water and a stick together.

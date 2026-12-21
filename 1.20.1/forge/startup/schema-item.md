---
title: "Read an item in a recipe component"
topic_id: core.startup.schema-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-item.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-item.js`

## Syntax

`event.components.inputItem()`

The script creates the components by name and saves them in `global.parts`. Inspect `inputItem` and `outputItem` there. The script alone does not log a conversion. The results below came from reading and writing values with those components.

## Example

```javascript
// Read an item in a recipe component.
StartupEvents.recipeSchemaRegistry(event => {
	global.parts = {}
	// List the factories to call and store under their own names.
	const names =
		'inputItem outputItem inputItemArray outputItemArray unwrappedInputItemArray outputItemIdWithCount inputFluid outputFluid inputFluidArray outputFluidArray inputFluidOrItem outputFluidOrItem inputFluidOrItemArray outputFluidOrItemArray'
	names.split(' ').forEach(name => (global.parts[name] = event.components[name]()))
})
```

## What it does

The `inputItem` and `outputItem` components retained the stick and diamond IDs. The array components each wrote two entries, including the unwrapped input array. The output with count format retained the diamond ID.

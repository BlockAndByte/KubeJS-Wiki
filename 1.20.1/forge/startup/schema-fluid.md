---
title: "Read a fluid in a recipe component"
topic_id: core.startup.schema-fluid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-fluid.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/schema-fluid.js`

## Syntax

`event.components.inputFluid()`

The script creates the components by name and saves them in `global.parts`. Inspect `inputFluid` and `outputFluid` there. The script alone does not log a conversion. The results below came from reading and writing values with those components.

## Example

```javascript
// Read a fluid in a recipe component.
StartupEvents.recipeSchemaRegistry(event => {
	global.parts = {}
	// List the factories to call and store under their own names.
	const names =
		'inputItem outputItem inputItemArray outputItemArray unwrappedInputItemArray outputItemIdWithCount inputFluid outputFluid inputFluidArray outputFluidArray inputFluidOrItem outputFluidOrItem inputFluidOrItemArray outputFluidOrItemArray'
	names.split(' ').forEach(name => (global.parts[name] = event.components[name]()))
})
```

## What it does

The `inputFluid` and `outputFluid` components preserved a water amount of 250. The array components serialized both the water and lava entries.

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

```javascript
// Read a fluid in a recipe component.
StartupEvents.recipeSchemaRegistry(event => {
	global.parts = {}
	const names =
		'inputItem outputItem inputItemArray outputItemArray unwrappedInputItemArray outputItemIdWithCount inputFluid outputFluid inputFluidArray outputFluidArray inputFluidOrItem outputFluidOrItem inputFluidOrItemArray outputFluidOrItemArray'
	names.split(' ').forEach(name => (global.parts[name] = event.components[name]()))
})
```

## What it does

The `inputFluid` and `outputFluid` components preserved a water amount of 250. The array components serialized both the water and lava entries.

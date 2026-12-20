---
title: "Register a basic recipe schema"
topic_id: core.startup.basic-recipe-keys
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.basic-recipe-keys.example1
---

Save this in `kubejs/startup_scripts/basic-recipe-keys.js`. Restart the server.

```javascript
// Register a recipe schema during startup.
StartupEvents.recipeSchemaRegistry(event=>{
	// Choose the audit namespace for this example.
	const n=event.namespace('audit')
	// Give the schema a name followed by its output key and input key.
	n.registerBasic('pair',event.components.outputItem().key('product'),event.components.inputItem().key('material'))
})
```

## What it does

The product and material keys created one constructor with a required output and input. This registers a schema only. A standalone `RecipeNamespace` held five entries after registering shaped, shapeless, special, copied and basic schemas. Copying one entry into a second namespace kept the original resource ID. This checks the namespace map only.

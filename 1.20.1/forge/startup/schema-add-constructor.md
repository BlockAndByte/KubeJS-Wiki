---
title: "Add a recipe constructor"
topic_id: core.startup.schema-add-constructor
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.schema-add-constructor.example1
---

Save this in `kubejs/startup_scripts/schema-add-constructor.js`. Restart the server.

## Syntax

`s.addConstructor(key)`

The first form accepts the group key alone. The other form takes a factory followed by the group and label keys.

## Example

```javascript
// Set up the schema during startup.
StartupEvents.recipeSchemaRegistry(event=>{
	// Look up the available component types.
	const c=event.components
	// Define the required group field.
	const key=c.anyString().key('group')
	// Give the label field an oak default.
	const label=c.anyString().key('label').optional('oak')
	// Load the recipe constructor factory.
	const Factory=Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeConstructor$Factory')
	// Choose the namespace for the new schema.
	const n=event.namespace('audit')
	// Register the custom schema with its group and label fields.
	n.registerBasic('custom',key,label)
	// Retrieve that schema by its local name.
	const s=n.get('custom').schema
	// Accept the group by itself.
	s.addConstructor(key)
	// Use the default factory with no overrides and accept the group and label in order.
	s.addConstructor(Factory.defaultWith((recipe,k)=>null),key,label)
})
```

## What it does

Use `schema.addConstructor(key)` for one argument. A second constructor taking a factory and two keys registered a two-argument form. Registering another one-argument form raised an error. JavaScript exposes the Java method named constructor as `addConstructor()`.

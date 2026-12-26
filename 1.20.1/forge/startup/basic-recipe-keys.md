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

## Syntax

`n.registerBasic(name, outputKey, inputKey)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'pair'` | Name assigned to the registered recipe schema. |
| `outputKey` | `event.components.outputItem().key('product')` | Schema field that holds the recipe result. |
| `inputKey` | `event.components.inputItem().key('material')` | Schema field that holds the recipe input. |

The namespace is `audit`. Register `pair` with the output named `product` and the input named `material`.

## Example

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

The schema has one constructor with two required keys. Registering it alone creates no recipe.

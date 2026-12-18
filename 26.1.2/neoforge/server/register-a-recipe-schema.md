---
title: Register a recipe schema
topic_id: core.server.register-a-recipe-schema
kind: guide
folders:
  - server_scripts
examples:
  - core.server.register-a-recipe-schema.example
section: Server scripts
related:
  - core.server.recipe-shape-type
  - core.server.recipe-shape-key-role
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ServerEvents.recipeSchemaRegistry with the callback below.
ServerEvents.recipeSchemaRegistry(event => {
	// Store the registered or throw result in furnace.
	const furnace = event.namespace('minecraft').getRegisteredOrThrow('smelting')
	// Register using the values below.
	// Recipe type ID, schema.
	event.register('minecraft:smelting', furnace.schema)
})
```

## What it does

Registers a new schema entry using the existing vanilla smelting schema. The test checks that the entry is replaced, that the same schema is attached, and that a furnace recipe still loads and crafts.

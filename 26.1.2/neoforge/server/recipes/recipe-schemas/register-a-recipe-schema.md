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

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipeSchemaRegistry(callback)`

Runs while recipe schemas are registered.

`event.register('minecraft:smelting', furnace.schema)` Recipe type ID, schema.

## Example

```javascript
// Handle ServerEvents.recipeSchemaRegistry with the callback below.
ServerEvents.recipeSchemaRegistry(event => {
	// Look up the registered vanilla smelting schema.
	const furnace = event.namespace('minecraft').getRegisteredOrThrow('smelting')
	// Register using the values below.
	// Recipe type ID, schema.
	event.register('minecraft:smelting', furnace.schema)
})
```

## What it does

Replaces the schema entry while keeping the same vanilla smelting schema attached. The furnace recipe still loads and crafts.

---
layout: wiki
title: "Register a recipe schema"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Handle ServerEvents.recipeSchemaRegistry with the callback below.
ServerEvents.recipeSchemaRegistry(event => {
	// Store the registered or throw result in furnace.
	const furnace = event.namespace('minecraft').getRegisteredOrThrow('smelting')
	// Register using the values below.
	event.register('minecraft:smelting', furnace.schema)
})
```

## What it does

Registers a new schema entry using the existing vanilla smelting schema. The test checks that the entry is replaced, that the same schema is attached, and that a furnace recipe still loads and crafts.

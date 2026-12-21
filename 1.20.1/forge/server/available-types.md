---
title: "Print available recipe types"
topic_id: core.recipes.available-types
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.available-types.example1
---

Save this in `kubejs/server_scripts/available-types.js`. Start the server.

## Syntax

`event.printAllTypes()`

Print the available recipe serializers during recipe loading.

## Example

```javascript
// Inspect the recipes during loading.
ServerEvents.recipes(event=>{
	// Print the available types.
	event.printAllTypes()
})
```

## What it does

The log listed available serializers under All recipe types [available].
